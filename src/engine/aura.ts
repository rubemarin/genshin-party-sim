import type {
  AuraSample,
  ElementType,
  ReactionEventLog,
  ReactionType,
} from "../types/sim";

interface ActiveAura {
  gauge: number; // 残量 U (0 ~ 1.6+)
  decayRate: number; // U / sec
}

interface IcdTracker {
  lastReset: number;
  hitsSinceReset: number;
}

export interface AuraApplicationResult {
  applied: boolean;
  reaction?: ReactionType;
  ampMultiplier?: number; // 1.5 or 2.0 (vaporize/melt)
  quickenType?: "aggravate" | "spread";
  transformative?: ReactionType;
  swirlElement?: ElementType;
  extraSwirlElement?: ElementType; // 感電共存時の二重拡散（水＋雷）
  stellarConductTriggered?: boolean;
  stellarSwirlTriggered?: boolean;
  lunarCrystallizeTriggered?: boolean;
  lunarCrystallizeCageTriggered?: boolean;
  consumedAura?: ElementType;
  detail?: string;
}

/**
 * KQMsim (pkg/reactable) の仕様を参考にした元素付着・減衰・ICD・反応エンジン
 * - 付着税 0.8x (1U -> 0.8U, 2U -> 1.6U)
 * - 減衰速度: 1U = 0.8 / 9.5s, 1.5U = 1.2 / 10.75s, 2U = 1.6 / 12s
 * - 標準 ICD: 2.5秒 / 3ヒット
 * - 星電導 (Polestar Field): 継続6s、4sごとに記録した氷/雷付着回数(キャラ毎0.1s ICD, 最大12層)を確定
 * - 星拡散 (Stellar Swirl): 継続8s、最大6層
 */
export class AuraEngine {
  private auras: Partial<Record<ElementType, ActiveAura>> = {};
  private quickenAura: ActiveAura | null = null;
  private icdMap = new Map<string, IcdTracker>();
  private currentTime = 0;

  // 星電導 (Polestar Field) / 月感電 / 月結晶
  private hasStellarConduct: boolean;
  private hasStellarSwirl: boolean;
  private hasLunarCharged: boolean;
  private hasLunarCrystallize: boolean;
  private lunarCrystallizeCount = 0;
  private bossMode: boolean;

  // 燃焼 (Burning) オーラ状態
  private burningUntil = -1;

  private polestarActiveUntil = -1;
  private polestarNextRefresh = -1;
  private polestarRecordedStacks = 0;
  public stellarConductStacks = 0;
  private stellarStackIcd = new Map<number, number>(); // slotIndex -> lastRecordTime

  // 星拡散
  private stellarSwirlUntil = -1;
  public stellarSwirlStacks = 0;

  // 超電導の物理耐性ダウン / 翠緑デバフ等
  public superconductUntil = -1;
  public dendroCores = 0;

  public samples: AuraSample[] = [];
  public reactions: ReactionEventLog[] = [];

  constructor(opts: {
    hasStellarConduct: boolean;
    hasStellarSwirl: boolean;
    hasLunarCharged?: boolean;
    hasLunarCrystallize?: boolean;
    bossMode: boolean;
  }) {
    this.hasStellarConduct = opts.hasStellarConduct;
    this.hasStellarSwirl = opts.hasStellarSwirl;
    this.hasLunarCharged = opts.hasLunarCharged ?? false;
    this.hasLunarCrystallize = opts.hasLunarCrystallize ?? false;
    this.bossMode = opts.bossMode;
    this.recordSample(0);
  }

  public advanceTo(time: number): void {
    if (time <= this.currentTime) return;

    // 極星領域の 4 秒ごとのスタック確定タイミングを正しく処理する
    while (
      this.polestarActiveUntil > this.currentTime &&
      this.polestarNextRefresh > this.currentTime &&
      this.polestarNextRefresh <= time
    ) {
      this.decayStep(this.polestarNextRefresh - this.currentTime);
      this.currentTime = this.polestarNextRefresh;

      if (this.currentTime <= this.polestarActiveUntil) {
        this.stellarConductStacks = Math.min(12, this.polestarRecordedStacks);
        this.polestarRecordedStacks = 0;
        this.polestarNextRefresh = this.currentTime + 4.0;
        this.recordSample(this.currentTime);
      } else {
        this.stellarConductStacks = 0;
        this.polestarRecordedStacks = 0;
        this.polestarNextRefresh = -1;
      }
    }

    // 残りの時間を進める（途中のサンプリング点も適度に打つ）
    const dt = time - this.currentTime;
    if (dt > 0.25) {
      const steps = Math.ceil(dt / 0.25);
      const stepDt = dt / steps;
      for (let i = 0; i < steps; i++) {
        this.decayStep(stepDt);
        this.currentTime += stepDt;
        this.checkExpirations();
        this.recordSample(this.currentTime);
      }
    } else {
      this.decayStep(dt);
      this.currentTime = time;
      this.checkExpirations();
    }
  }

  private decayStep(dt: number): void {
    if (dt <= 0) return;
    for (const el of Object.keys(this.auras) as ElementType[]) {
      const a = this.auras[el];
      if (!a) continue;
      a.gauge -= a.decayRate * dt;
      if (a.gauge <= 0.001) {
        delete this.auras[el];
      }
    }
    if (this.quickenAura) {
      this.quickenAura.gauge -= this.quickenAura.decayRate * dt;
      if (this.quickenAura.gauge <= 0.001) {
        this.quickenAura = null;
      }
    }
  }

  private checkExpirations(): void {
    if (this.polestarActiveUntil >= 0 && this.currentTime > this.polestarActiveUntil) {
      this.polestarActiveUntil = -1;
      this.polestarNextRefresh = -1;
      this.stellarConductStacks = 0;
      this.polestarRecordedStacks = 0;
    }
    if (this.stellarSwirlUntil >= 0 && this.currentTime > this.stellarSwirlUntil) {
      this.stellarSwirlUntil = -1;
      this.stellarSwirlStacks = 0;
    }
  }

  public isPolestarActive(): boolean {
    return this.polestarActiveUntil >= this.currentTime;
  }

  public isBurningActive(): boolean {
    return this.burningUntil >= this.currentTime;
  }

  public hasElementalAura(el: ElementType): boolean {
    if (el === "pyro" && this.burningUntil >= this.currentTime) return true;
    if (el === "dendro" && this.quickenAura && this.quickenAura.gauge > 0.01) return true;
    return this.hasAura(el);
  }

  public isSuperconductActive(): boolean {
    return this.superconductUntil >= this.currentTime;
  }

  public hasAura(el: ElementType): boolean {
    return (this.auras[el]?.gauge ?? 0) > 0.01;
  }

  public hasQuicken(): boolean {
    return (this.quickenAura?.gauge ?? 0) > 0.01;
  }

  public getCurrentAuras(): Partial<Record<ElementType, number>> {
    const out: Partial<Record<ElementType, number>> = {};
    for (const el of Object.keys(this.auras) as ElementType[]) {
      const g = this.auras[el]?.gauge ?? 0;
      if (g > 0.01) out[el] = Number(g.toFixed(3));
    }
    if (this.quickenAura && this.quickenAura.gauge > 0.01) {
      out.dendro = Math.max(out.dendro ?? 0, Number(this.quickenAura.gauge.toFixed(3)));
    }
    return out;
  }

  private recordSample(t: number): void {
    const rounded = Number(t.toFixed(2));
    const prev = this.samples[this.samples.length - 1];
    const sample: AuraSample = {
      time: rounded,
      auras: this.getCurrentAuras(),
      stellarConductStacks: this.stellarConductStacks,
      stellarSwirlStacks: this.stellarSwirlStacks,
    };
    if (prev && Math.abs(prev.time - rounded) < 0.005) {
      this.samples[this.samples.length - 1] = sample;
    } else {
      this.samples.push(sample);
    }
  }

  private checkIcd(slotIndex: number, icdGroup: string | undefined, time: number): boolean {
    if (icdGroup === "none") return true;
    const key = `${slotIndex}:${icdGroup || "default"}`;
    const tracker = this.icdMap.get(key);
    if (!tracker || time - tracker.lastReset >= 2.5) {
      this.icdMap.set(key, { lastReset: time, hitsSinceReset: 1 });
      return true;
    }
    tracker.hitsSinceReset += 1;
    // 3ヒットルール: 1, 4, 7... ヒット目で付着
    return (tracker.hitsSinceReset - 1) % 3 === 0;
  }

  private calcDecayRate(rawU: number): number {
    if (rawU >= 1.9) return 1.6 / 12.0;
    if (rawU >= 1.4) return 1.2 / 10.75;
    return 0.8 / 9.5;
  }

  private setAura(el: ElementType, rawU: number): void {
    const appliedU = rawU * 0.8;
    const existing = this.auras[el];
    if (!existing) {
      this.auras[el] = { gauge: appliedU, decayRate: this.calcDecayRate(rawU) };
    } else {
      // 同元素再付着: ゲージは大きい方を取り、減衰速度は既存維持
      existing.gauge = Math.max(existing.gauge, appliedU);
    }
  }

  private consumeAura(el: ElementType, amount: number): number {
    const a = this.auras[el];
    if (!a) return 0;
    const used = Math.min(a.gauge, amount);
    a.gauge -= used;
    if (a.gauge <= 0.01) {
      delete this.auras[el];
    }
    return used;
  }

  private recordPolestarElementHit(slotIndex: number, element: ElementType): void {
    if (!this.hasStellarConduct || !this.isPolestarActive()) return;
    if (element !== "cryo" && element !== "electro") return;
    const last = this.stellarStackIcd.get(slotIndex) ?? -99;
    if (this.currentTime - last < 0.1) return;
    this.stellarStackIcd.set(slotIndex, this.currentTime);
    this.polestarRecordedStacks = Math.min(12, this.polestarRecordedStacks + 1);
  }

  private triggerPolestarField(slotIndex: number, triggerEl: ElementType, consumed: ElementType): void {
    const wasActive = this.isPolestarActive();
    this.polestarActiveUntil = this.currentTime + 6.0;
    if (!wasActive) {
      // KQMsim: 極星領域初回展開時に即 refresh(0層) → 4秒後に記録スタック確定
      this.stellarConductStacks = 0;
      this.polestarRecordedStacks = 0;
      this.polestarNextRefresh = this.currentTime + 4.0;
    }
    this.reactions.push({
      time: Number(this.currentTime.toFixed(2)),
      type: "stellarConduct",
      triggerSlot: slotIndex,
      triggerElement: triggerEl,
      consumedAura: consumed,
      detail: `星電導発動 (現在 ${this.stellarConductStacks}層 / 記録中 ${this.polestarRecordedStacks})`,
    });
  }

  /**
   * 敵への元素攻撃適用。反応・付着・星反応を判定して結果を返す。
   */
  public applyElement(params: {
    time: number;
    slotIndex: number;
    element: ElementType;
    gauge: number;
    icdGroup?: string;
  }): AuraApplicationResult {
    this.advanceTo(params.time);
    const { slotIndex, element, gauge, icdGroup } = params;

    if (element === "physical" || gauge <= 0) {
      return { applied: false };
    }

    const canApply = this.checkIcd(slotIndex, icdGroup, this.currentTime);
    if (!canApply) {
      return { applied: false };
    }

    // 反応前の状態をスナップショット（グラフのステップ描画用）
    this.recordSample(Math.max(0, this.currentTime - 0.01));

    // 極星領域内での氷・雷付着記録（反応有無にかかわらず付着試行でカウント）
    this.recordPolestarElementHit(slotIndex, element);

    const res: AuraApplicationResult = { applied: true };

    // --- 1. 激化（原激化オーラが存在する場合） ---
    if (this.hasQuicken()) {
      if (element === "electro") {
        res.reaction = "aggravate";
        res.quickenType = "aggravate";
        res.consumedAura = "dendro";
        this.setAura("electro", gauge);
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "aggravate",
          triggerSlot: slotIndex,
          triggerElement: "electro",
          consumedAura: "dendro",
          detail: "超激化 (1.15x)",
        });
        this.recordSample(this.currentTime);
        return res;
      }
      if (element === "dendro") {
        res.reaction = "spread";
        res.quickenType = "spread";
        res.consumedAura = "dendro";
        this.setAura("dendro", gauge);
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "spread",
          triggerSlot: slotIndex,
          triggerElement: "dendro",
          consumedAura: "dendro",
          detail: "草激化 (1.25x)",
        });
        this.recordSample(this.currentTime);
        return res;
      }
    }

    // --- 2. 炎 ---
    if (element === "pyro") {
      if (this.hasAura("hydro")) {
        this.consumeAura("hydro", gauge * 0.5);
        res.reaction = "vaporize";
        res.ampMultiplier = 1.5;
        res.consumedAura = "hydro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "vaporize",
          triggerSlot: slotIndex,
          triggerElement: "pyro",
          consumedAura: "hydro",
          detail: "蒸発 (1.5x)",
        });
      } else if (this.hasAura("cryo")) {
        this.consumeAura("cryo", gauge * 2.0);
        res.reaction = "melt";
        res.ampMultiplier = 2.0;
        res.consumedAura = "cryo";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "melt",
          triggerSlot: slotIndex,
          triggerElement: "pyro",
          consumedAura: "cryo",
          detail: "溶解 (2.0x)",
        });
      } else if (this.hasAura("electro")) {
        this.consumeAura("electro", gauge);
        res.reaction = "overload";
        res.transformative = "overload";
        res.consumedAura = "electro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "overload",
          triggerSlot: slotIndex,
          triggerElement: "pyro",
          consumedAura: "electro",
          detail: "過負荷",
        });
      } else if (this.hasAura("dendro")) {
        // 燃焼 (Burning): 炎+草で燃焼状態に入り、2U炎オーラ＆草オーラが継続維持される
        this.setAura("pyro", Math.max(gauge, 2.0));
        this.burningUntil = Math.max(this.burningUntil, this.currentTime + 2.5);
        res.reaction = "burning";
        res.consumedAura = "dendro";
      } else {
        this.setAura("pyro", gauge);
      }
      if (this.dendroCores > 0) {
        this.dendroCores = Math.max(0, this.dendroCores - 2);
        res.transformative = "burgeon";
      }
      this.recordSample(this.currentTime);
      return res;
    }

    // --- 3. 水 ---
    if (element === "hydro") {
      if (this.hasAura("pyro")) {
        this.consumeAura("pyro", gauge * 2.0);
        res.reaction = "vaporize";
        res.ampMultiplier = 2.0;
        res.consumedAura = "pyro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "vaporize",
          triggerSlot: slotIndex,
          triggerElement: "hydro",
          consumedAura: "pyro",
          detail: "蒸発 (2.0x)",
        });
      } else if (this.hasAura("dendro")) {
        this.consumeAura("dendro", gauge * 0.5);
        this.dendroCores = Math.min(5, this.dendroCores + 1);
        res.reaction = "bloom";
        res.transformative = "bloom";
        res.consumedAura = "dendro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "bloom",
          triggerSlot: slotIndex,
          triggerElement: "hydro",
          consumedAura: "dendro",
          detail: `開花 (草原核: ${this.dendroCores})`,
        });
      } else if (this.hasAura("electro")) {
        this.consumeAura("electro", 0.4);
        this.setAura("hydro", gauge);
        const ecType: ReactionType = this.hasLunarCharged ? "lunarCharged" : "electroCharged";
        res.reaction = ecType;
        res.transformative = ecType;
        res.consumedAura = "electro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: ecType,
          triggerSlot: slotIndex,
          triggerElement: "hydro",
          consumedAura: "electro",
          detail: this.hasLunarCharged ? "月感電 (雷雲)" : "感電",
        });
      } else if (this.hasAura("cryo")) {
        this.consumeAura("cryo", gauge);
        res.reaction = "freeze";
        res.consumedAura = "cryo";
        if (!this.bossMode) {
          this.setAura("cryo", gauge * 0.8);
        }
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "freeze",
          triggerSlot: slotIndex,
          triggerElement: "hydro",
          consumedAura: "cryo",
          detail: this.bossMode ? "凍結 (ボス: 凍結状態無効)" : "凍結",
        });
      } else {
        this.setAura("hydro", gauge);
      }
      this.recordSample(this.currentTime);
      return res;
    }

    // --- 4. 氷 ---
    if (element === "cryo") {
      if (this.hasAura("pyro")) {
        this.consumeAura("pyro", gauge * 0.5);
        // 燃焼中 (草オーラ残存) なら即座に再燃して炎オーラを維持 (燃焼溶解仕様)
        if (this.hasAura("dendro") && this.currentTime <= this.burningUntil + 2.0) {
          this.setAura("pyro", 1.5);
          this.burningUntil = Math.max(this.burningUntil, this.currentTime + 2.0);
        }
        res.reaction = "melt";
        res.ampMultiplier = 1.5;
        res.consumedAura = "pyro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "melt",
          triggerSlot: slotIndex,
          triggerElement: "cryo",
          consumedAura: "pyro",
          detail: "溶解 (1.5x)",
        });
      } else if (this.hasAura("electro")) {
        this.consumeAura("electro", gauge);
        this.superconductUntil = this.currentTime + 12.0;
        if (this.hasStellarConduct) {
          res.reaction = "stellarConduct";
          res.stellarConductTriggered = true;
          res.consumedAura = "electro";
          this.triggerPolestarField(slotIndex, "cryo", "electro");
        } else {
          res.reaction = "superconduct";
          res.transformative = "superconduct";
          res.consumedAura = "electro";
          this.reactions.push({
            time: Number(this.currentTime.toFixed(2)),
            type: "superconduct",
            triggerSlot: slotIndex,
            triggerElement: "cryo",
            consumedAura: "electro",
            detail: "超電導 (物理耐性-40%)",
          });
        }
      } else if (this.hasAura("hydro")) {
        this.consumeAura("hydro", gauge);
        res.reaction = "freeze";
        res.consumedAura = "hydro";
        if (!this.bossMode) {
          this.setAura("cryo", gauge * 0.8);
        }
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "freeze",
          triggerSlot: slotIndex,
          triggerElement: "cryo",
          consumedAura: "hydro",
          detail: this.bossMode ? "凍結 (ボス: 凍結状態無効)" : "凍結",
        });
      } else {
        this.setAura("cryo", gauge);
      }
      this.recordSample(this.currentTime);
      return res;
    }

    // --- 5. 雷 ---
    if (element === "electro") {
      if (this.dendroCores > 0) {
        this.dendroCores = Math.max(0, this.dendroCores - 2);
        res.transformative = "hyperbloom";
        res.reaction = "hyperbloom";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "hyperbloom",
          triggerSlot: slotIndex,
          triggerElement: "electro",
          consumedAura: "dendro",
          detail: "超開花 (3.0x)",
        });
      }
      if (this.hasAura("cryo")) {
        this.consumeAura("cryo", gauge);
        this.superconductUntil = this.currentTime + 12.0;
        if (this.hasStellarConduct) {
          res.reaction = "stellarConduct";
          res.stellarConductTriggered = true;
          res.consumedAura = "cryo";
          this.triggerPolestarField(slotIndex, "electro", "cryo");
        } else {
          res.reaction = "superconduct";
          res.transformative = "superconduct";
          res.consumedAura = "cryo";
          this.reactions.push({
            time: Number(this.currentTime.toFixed(2)),
            type: "superconduct",
            triggerSlot: slotIndex,
            triggerElement: "electro",
            consumedAura: "cryo",
            detail: "超電導 (物理耐性-40%)",
          });
        }
      } else if (this.hasAura("dendro")) {
        const used = this.consumeAura("dendro", gauge);
        const qGauge = Math.min(used, gauge * 0.8) || 0.8;
        this.quickenAura = {
          gauge: Math.max(qGauge, 0.8),
          decayRate: 0.8 / 9.0,
        };
        res.reaction = "quicken";
        res.consumedAura = "dendro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "quicken",
          triggerSlot: slotIndex,
          triggerElement: "electro",
          consumedAura: "dendro",
          detail: "原激化",
        });
      } else if (this.hasAura("hydro")) {
        this.consumeAura("hydro", 0.4);
        this.setAura("electro", gauge);
        const ecType: ReactionType = this.hasLunarCharged ? "lunarCharged" : "electroCharged";
        res.reaction = ecType;
        res.transformative = ecType;
        res.consumedAura = "hydro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: ecType,
          triggerSlot: slotIndex,
          triggerElement: "electro",
          consumedAura: "hydro",
          detail: this.hasLunarCharged ? "月感電 (雷雲)" : "感電",
        });
      } else if (this.hasAura("pyro")) {
        this.consumeAura("pyro", gauge);
        res.reaction = "overload";
        res.transformative = "overload";
        res.consumedAura = "pyro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "overload",
          triggerSlot: slotIndex,
          triggerElement: "electro",
          consumedAura: "pyro",
          detail: "過負荷",
        });
      } else {
        this.setAura("electro", gauge);
      }
      this.recordSample(this.currentTime);
      return res;
    }

    // --- 6. 草 ---
    if (element === "dendro") {
      if (this.hasAura("electro")) {
        const used = this.consumeAura("electro", gauge);
        this.quickenAura = {
          gauge: Math.max(used, 0.8),
          decayRate: 0.8 / 9.0,
        };
        res.reaction = "quicken";
        res.consumedAura = "electro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "quicken",
          triggerSlot: slotIndex,
          triggerElement: "dendro",
          consumedAura: "electro",
          detail: "原激化",
        });
      } else if (this.hasAura("hydro")) {
        this.consumeAura("hydro", gauge * 2.0);
        this.dendroCores = Math.min(5, this.dendroCores + 1);
        res.reaction = "bloom";
        res.transformative = "bloom";
        res.consumedAura = "hydro";
        this.reactions.push({
          time: Number(this.currentTime.toFixed(2)),
          type: "bloom",
          triggerSlot: slotIndex,
          triggerElement: "dendro",
          consumedAura: "hydro",
          detail: `開花 (草原核: ${this.dendroCores})`,
        });
      } else if (this.hasAura("pyro")) {
        // 燃焼 (Burning): 草+炎で燃焼維持
        this.setAura("dendro", Math.max(gauge, 1.0));
        this.setAura("pyro", 2.0);
        this.burningUntil = Math.max(this.burningUntil, this.currentTime + 2.5);
        res.reaction = "burning";
        res.transformative = "burning";
        res.consumedAura = "pyro";
      } else {
        this.setAura("dendro", gauge);
      }
      this.recordSample(this.currentTime);
      return res;
    }

    // --- 7. 風（拡散 / 星拡散 / 感電共存時の二重拡散） ---
    if (element === "anemo") {
      const swirlTargets: ElementType[] = ["pyro", "hydro", "electro", "cryo"];
      for (const t of swirlTargets) {
        if (this.hasAura(t)) {
          this.consumeAura(t, gauge * 0.5);
          if (t === "cryo" && this.hasStellarSwirl) {
            this.stellarSwirlUntil = this.currentTime + 8.0;
            this.stellarSwirlStacks = Math.min(6, this.stellarSwirlStacks + 1);
            res.reaction = "stellarSwirl";
            res.stellarSwirlTriggered = true;
            res.swirlElement = "cryo";
            res.consumedAura = "cryo";
            this.reactions.push({
              time: Number(this.currentTime.toFixed(2)),
              type: "stellarSwirl",
              triggerSlot: slotIndex,
              triggerElement: "anemo",
              consumedAura: "cryo",
              detail: `星拡散 (${this.stellarSwirlStacks}層)`,
            });
          } else {
            res.reaction = "swirl";
            res.transformative = "swirl";
            res.swirlElement = t;
            res.consumedAura = t;
            this.reactions.push({
              time: Number(this.currentTime.toFixed(2)),
              type: "swirl",
              triggerSlot: slotIndex,
              triggerElement: "anemo",
              consumedAura: t,
              detail: `拡散 (${t})`,
            });
            // 感電共存 (hydro + electro) 時は水・雷の二重拡散が同時発動 (原神本家仕様)
            if (t === "hydro" && this.hasAura("electro")) {
              this.consumeAura("electro", gauge * 0.5);
              res.extraSwirlElement = "electro";
              this.reactions.push({
                time: Number(this.currentTime.toFixed(2)),
                type: "swirl",
                triggerSlot: slotIndex,
                triggerElement: "anemo",
                consumedAura: "electro",
                detail: "二重拡散 (electro)",
              });
            }
          }
          break;
        }
      }
      this.recordSample(this.currentTime);
      return res;
    }

    // --- 8. 岩（結晶 / 月結晶） ---
    if (element === "geo") {
      const crystalTargets: ElementType[] = ["pyro", "hydro", "electro", "cryo"];
      for (const t of crystalTargets) {
        if (this.hasAura(t)) {
          this.consumeAura(t, gauge * 0.5);
          if (t === "hydro" && this.hasLunarCrystallize) {
            this.lunarCrystallizeCount += 1;
            const cageTriggered = this.lunarCrystallizeCount >= 3;
            if (cageTriggered) {
              this.lunarCrystallizeCount = 0;
            }
            res.reaction = "lunarCrystallize";
            res.lunarCrystallizeTriggered = true;
            res.lunarCrystallizeCageTriggered = cageTriggered;
            res.consumedAura = "hydro";
            this.reactions.push({
              time: Number(this.currentTime.toFixed(2)),
              type: "lunarCrystallize",
              triggerSlot: slotIndex,
              triggerElement: "geo",
              consumedAura: "hydro",
              detail: cageTriggered ? "月結晶・月籠攻撃" : `月結晶 (${this.lunarCrystallizeCount}/3)`,
            });
          } else {
            res.reaction = "crystallize";
            res.consumedAura = t;
            this.reactions.push({
              time: Number(this.currentTime.toFixed(2)),
              type: "crystallize",
              triggerSlot: slotIndex,
              triggerElement: "geo",
              consumedAura: t,
              detail: "結晶",
            });
          }
          break;
        }
      }
      this.recordSample(this.currentTime);
      return res;
    }

    return res;
  }
}
