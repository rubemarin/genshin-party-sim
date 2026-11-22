import type {
  CharacterDef,
  CharEnergySummary,
  ElementType,
  EnergyPoint,
  RotationMode,
} from "../types/sim";

export interface EnergyTimelineEvent {
  time: number;
  kind: "particle" | "flat" | "burst";
  slotIndex: number; // 発生元 or 発動者
  activeSlot: number; // その瞬間の出場キャラ
  element?: ElementType | "clear";
  count?: number; // 粒子数
  flatAmount?: number; // 固定エネルギー
  target?: "self" | "party";
  label: string;
}

/**
 * 粒子受取エネルギー計算 (原神標準 4人パーティ: オフフィールド倍率 0.6)
 */
function particleBaseEnergy(
  particleEl: ElementType | "clear",
  receiverEl: ElementType,
  isOnField: boolean,
): number {
  const fieldMult = isOnField ? 1.0 : 0.6;
  if (particleEl === "clear") return 2.0 * fieldMult;
  if (particleEl === receiverEl) return 3.0 * fieldMult;
  return 1.0 * fieldMult;
}

/**
 * 指定 ER% で全爆発を撃てるか判定し、エネルギー推移タイムラインを生成する
 */
function simulateCharEnergy(params: {
  slotIndex: number;
  char: CharacterDef;
  events: EnergyTimelineEvent[];
  erPct: number;
  mode: RotationMode;
  totalDuration: number;
  rotationCount?: number;
}): { ok: boolean; timeline: EnergyPoint[]; flatGained: number; particlesGen: number } {
  const { slotIndex, char, events, erPct, mode, totalDuration, rotationCount = 1 } = params;
  const maxE = char.energyCost;
  const erMult = erPct / 100;

  let energy = mode === "spiral" ? maxE : 0;
  let totalCycleGain = 0;
  let ok = true;
  let flatGained = 0;
  let particlesGen = 0;

  const timeline: EnergyPoint[] = [
    {
      time: 0,
      energy: Number(energy.toFixed(2)),
      pct: maxE > 0 ? Math.min(100, (energy / maxE) * 100) : 100,
    },
  ];

  const sorted = [...events].sort((a, b) => a.time - b.time);

  for (const ev of sorted) {
    if (ev.kind === "particle" && ev.element && ev.count) {
      if (ev.slotIndex === slotIndex) {
        particlesGen += ev.count;
      }
      const isOnField = ev.activeSlot === slotIndex;
      const base = particleBaseEnergy(ev.element, char.element, isOnField);
      const gain = base * ev.count * erMult;
      totalCycleGain += gain;
      energy = Math.min(maxE, energy + gain);
      timeline.push({
        time: Number(ev.time.toFixed(2)),
        energy: Number(energy.toFixed(2)),
        pct: maxE > 0 ? Math.min(100, (energy / maxE) * 100) : 100,
        event: `${ev.label} (+${gain.toFixed(1)})`,
      });
    } else if (ev.kind === "flat" && ev.flatAmount) {
      const applies =
        ev.target === "party" ||
        (ev.target === "self" && ev.slotIndex === slotIndex);
      if (applies) {
        flatGained += ev.flatAmount;
        totalCycleGain += ev.flatAmount;
        energy = Math.min(maxE, energy + ev.flatAmount);
        timeline.push({
          time: Number(ev.time.toFixed(2)),
          energy: Number(energy.toFixed(2)),
          pct: maxE > 0 ? Math.min(100, (energy / maxE) * 100) : 100,
          event: `${ev.label} (+${ev.flatAmount.toFixed(1)})`,
        });
      }
    } else if (ev.kind === "burst" && ev.slotIndex === slotIndex && maxE > 0) {
      if (energy + 0.05 < maxE) {
        ok = false;
      }
      timeline.push({
        time: Number(Math.max(0, ev.time - 0.01).toFixed(2)),
        energy: Number(energy.toFixed(2)),
        pct: Math.min(100, (energy / maxE) * 100),
      });
      energy = 0;
      timeline.push({
        time: Number(ev.time.toFixed(2)),
        energy: 0,
        pct: 0,
        event: `元素爆発発動 (-${maxE})`,
      });
    }
  }

  // 螺旋モードで1回だけ爆発する場合のループ継続判定:
  // - 単ローテ計算 (rotationCount <= 1): ローテ終了時に満タン回帰を要求
  // - 複数ローテ計算 (rotationCount >= 2): 隔ローテ爆発（2ローテに1回）なので、
  //   2ローテ全体の獲得エネルギー総量が maxE 以上であれば次サイクルの同タイミングで再充填可能
  const bursts = sorted.filter(
    (e) => e.kind === "burst" && e.slotIndex === slotIndex,
  );
  if (mode === "spiral" && bursts.length === 1 && maxE > 0) {
    if (rotationCount <= 1) {
      if (energy + 0.05 < maxE) {
        ok = false;
      }
    } else {
      if (totalCycleGain + 0.05 < maxE) {
        ok = false;
      }
    }
  }

  timeline.push({
    time: Number(totalDuration.toFixed(2)),
    energy: Number(energy.toFixed(2)),
    pct: maxE > 0 ? Math.min(100, (energy / maxE) * 100) : 100,
  });

  return { ok, timeline, flatGained, particlesGen };
}

/**
 * 全パーティメンバーの必要チャージ効率(ER%)を二分探索で算出し、推移タイムラインを返す
 */
export function computePartyEnergy(params: {
  chars: CharacterDef[];
  events: EnergyTimelineEvent[];
  mode: RotationMode;
  totalDuration: number;
  enemyParticlesEnabled: boolean;
  rotationCount?: number;
}): CharEnergySummary[] {
  const { chars, events, mode, totalDuration, enemyParticlesEnabled, rotationCount = 1 } = params;

  const allEvents = [...events];
  // 敵HP粒子（螺旋・単体ボス標準: 約6.0秒ごとに無色1粒子相当 = 18sローテで3粒子）
  if (enemyParticlesEnabled && totalDuration > 0) {
    const interval = 6.0;
    for (let t = interval; t < totalDuration; t += interval) {
      // その時刻の出場キャラを直近イベントから推定
      let activeSlot = 0;
      for (const ev of events) {
        if (ev.time <= t) activeSlot = ev.activeSlot;
      }
      allEvents.push({
        time: t,
        kind: "particle",
        slotIndex: -1,
        activeSlot,
        element: "clear",
        count: 1,
        label: "敵HP粒子",
      });
    }
  }

  return chars.map((char, slotIndex) => {
    const hasBurst = allEvents.some(
      (e) => e.kind === "burst" && e.slotIndex === slotIndex,
    );

    if (!hasBurst || char.energyCost <= 0) {
      const sim = simulateCharEnergy({
        slotIndex,
        char,
        events: allEvents,
        erPct: 100,
        mode,
        totalDuration,
        rotationCount,
      });
      return {
        slotIndex,
        charId: char.id,
        charName: char.name,
        energyCost: char.energyCost,
        requiredEr: 100,
        particlesGenerated: Number(sim.particlesGen.toFixed(1)),
        flatEnergyGained: Number(sim.flatGained.toFixed(1)),
        timeline: sim.timeline,
      };
    }

    // 100% で足りるか先にチェック
    const at100 = simulateCharEnergy({
      slotIndex,
      char,
      events: allEvents,
      erPct: 100,
      mode,
      totalDuration,
      rotationCount,
    });
    if (at100.ok) {
      return {
        slotIndex,
        charId: char.id,
        charName: char.name,
        energyCost: char.energyCost,
        requiredEr: 100,
        particlesGenerated: Number(at100.particlesGen.toFixed(1)),
        flatEnergyGained: Number(at100.flatGained.toFixed(1)),
        timeline: at100.timeline,
      };
    }

    // 二分探索 (100% ~ 400%)
    let lo = 100;
    let hi = 400;
    for (let iter = 0; iter < 24; iter++) {
      const mid = (lo + hi) / 2;
      const test = simulateCharEnergy({
        slotIndex,
        char,
        events: allEvents,
        erPct: mid,
        mode,
        totalDuration,
        rotationCount,
      });
      if (test.ok) {
        hi = mid;
      } else {
        lo = mid;
      }
    }

    const reqEr = Number(Math.min(400, Math.ceil(hi * 100) / 100).toFixed(2));
    const finalSim = simulateCharEnergy({
      slotIndex,
      char,
      events: allEvents,
      erPct: reqEr,
      mode,
      totalDuration,
      rotationCount,
    });

    return {
      slotIndex,
      charId: char.id,
      charName: char.name,
      energyCost: char.energyCost,
      requiredEr: reqEr,
      particlesGenerated: Number(finalSim.particlesGen.toFixed(1)),
      flatEnergyGained: Number(finalSim.flatGained.toFixed(1)),
      timeline: finalSim.timeline,
    };
  });
}
