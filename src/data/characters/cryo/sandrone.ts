import type { CharacterDef, ComboActionDef, HitSpec } from "../../../types/sim";

function buildSandroneMultiCa(count: 3 | 6): ComboActionDef {
  // kqmsim charge.go 準拠:
  // chargeFirstTick = 18F (0.30s) 後に掃射・ヒート開始、以後 60F (1.00s) 毎に冷却ビーム発射、
  // 最終ビーム(count発目)で最大ヒート到達後 +19F (0.317s) で終了。
  // → 3CA = 0.30 + 3.00 + 0.317 = 3.617s (217F) / 6CA = 0.30 + 6.00 + 0.317 = 6.617s (397F)
  const firstTick = 0.3;
  const beamInterval = 1.0;
  const endDelay = 0.317;
  const hits: HitSpec[] = [];
  const particles: { offset: number; element: "cryo"; count: number }[] = [];
  for (let i = 0; i < count; i++) {
    const base = Number((firstTick + i * beamInterval).toFixed(3));
    particles.push({ offset: Number((base + 0.9).toFixed(3)), element: "cryo", count: 0.35 });
    hits.push(
      {
        offset: base,
        label: "重撃掃射",
        category: "charged",
        element: "cryo",
        scaleStat: "atk",
        multiplier: 0.85,
        gauge: 1,
        icdGroup: "sandrone-sweep",
        hits: 4,
        hitInterval: 0.25,
      },
      {
        offset: Number((base + beamInterval).toFixed(3)),
        label: "冷却ビーム (星電導)",
        category: "stellarConduct",
        element: "cryo",
        scaleStat: "atk",
        multiplier: 1.615,
        gauge: 0,
        icdGroup: "none",
        stellarType: "conduct",
      },
    );
  }
  return {
    id: count === 3 ? "ca3" : "ca6",
    shortLabel: `${count}CA`,
    name: `${count}CA (重撃掃射×${count * 4} + 冷却ビーム×${count}${count === 6 ? " / 1凸以上" : ""})`,
    kind: "charged",
    duration: Number((firstTick + count * beamInterval + endDelay).toFixed(3)),
    particles,
    buffs: [
      {
        id: "sandrone-stellar-base",
        label: "サンドローネ: チーム星反応基礎ダメ+14% (C1: チーム星反応ダメ+30%)",
        target: "party",
        startOffset: 0.1,
        duration: 18,
        dynamic: ({ sourceStats, sourceSlot }) => ({
          stellarBaseDmgBonus: Math.min(14, Math.floor(((sourceStats.atk / 100) * 0.7) * 100) / 100),
          stellarDmgBonus: sourceSlot.constellation >= 1 ? 30 : 0,
        }),
      },
    ],
    hits,
  };
}

function buildSandroneCombos(cons: number): ComboActionDef[] {
  const list: ComboActionDef[] = [
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃掃射×4 + 冷却ビーム×1 (星電導/星拡散1.5倍 + 氷粒子0.35 + 星基礎ダメ+14%)",
      kind: "charged",
      duration: 1.217,
      particles: [{ offset: 0.9, element: "cryo", count: 0.35 }],
      buffs: [
        {
          id: "sandrone-stellar-base",
          label: "サンドローネ: チーム星反応基礎ダメ+14% (C1: チーム星反応ダメ+30%)",
          target: "party",
          startOffset: 0.1,
          duration: 18,
          dynamic: ({ sourceStats, sourceSlot }) => ({
            stellarBaseDmgBonus: Math.min(14, Math.floor(((sourceStats.atk / 100) * 0.7) * 100) / 100),
            stellarDmgBonus: sourceSlot.constellation >= 1 ? 30 : 0,
          }),
        },
      ],
      hits: [
        {
          offset: 0.3,
          label: "重撃掃射",
          category: "charged",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 0.85,
          gauge: 1,
          icdGroup: "sandrone-sweep",
          hits: 4,
          hitInterval: 0.25,
        },
        {
          offset: 1.0,
          label: "冷却ビーム (星電導)",
          category: "stellarConduct",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 1.615,
          gauge: 0,
          icdGroup: "none",
          stellarType: "conduct",
        },
      ],
    },
    buildSandroneMultiCa(3),
    ...(cons >= 1 ? [buildSandroneMultiCa(6)] : []),
    {
      id: "e",
      shortLabel: "E",
      name: "事象式：自在な解析 (プリズム弾×2: 2発目星電導/星拡散×4 + 氷粒子1)",
      kind: "skill",
      duration: 0.467,
      cooldown: 4,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "cryo", count: 1 }],
      buffs: [
        {
          id: "sandrone-stellar-base",
          label: "サンドローネ: チーム星反応基礎ダメ+14%",
          target: "party",
          startOffset: 0.1,
          duration: 18,
          dynamic: ({ sourceStats }) => ({
            stellarBaseDmgBonus: Math.min(14, Math.floor(((sourceStats.atk / 100) * 0.7) * 100) / 100),
          }),
        },
      ],
      hits: [
        {
          offset: 0.3,
          label: "プリズム弾 1発目",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 0.5832,
          gauge: 1,
          icdGroup: "sandrone-e",
        },
        {
          offset: 0.5,
          label: "プリズム弾 2発目 (星電導×4)",
          category: "stellarConduct",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 0.3888,
          specialMult: 4.0,
          gauge: 0,
          icdGroup: "none",
          stellarType: "conduct",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "事象式：Q.E.D (砲撃×3 + 負温度エネルギー光線 星電導/星拡散×2)",
      kind: "burst",
      duration: 1.7,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 0.9,
          label: "爆発砲撃",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 1.5879,
          gauge: 1,
          icdGroup: "sandrone-q",
          hits: 3,
          hitInterval: 0.2,
        },
        {
          offset: 1.55,
          label: "爆発光線 (星電導×2)",
          category: "stellarConduct",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 3.9696,
          specialMult: 2.0,
          gauge: 0,
          icdGroup: "none",
          stellarType: "conduct",
        },
      ],
    },
    {
      id: "n3",
      shortLabel: "N(x)",
      name: "事象式：自明の演繹 N(x) (通常1〜3段)",
      kind: "normal",
      duration: 0.5,
      hits: [
        { offset: 0.4, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.508, gauge: 0 },
      ],
      normalSequence: [
        { stepDuration: 0.5, hits: [{ offset: 0.4, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.508, gauge: 0 }] },
        { stepDuration: 0.517, hits: [{ offset: 0.417, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3283, gauge: 0 }] },
        { stepDuration: 1.15, hits: [{ offset: 0.817, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.0322, gauge: 0 }] },
      ],
    },
  ];
  return list;
}

export const sandrone: CharacterDef = {
  id: "sandrone",
  name: "サンドローネ",
  enName: "Sandrone",
  element: "cryo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/sandrone.webp",
  energyCost: 60,
  base: { hp: 13225.58, atk: 342.03, def: 752.41, em: 0 },
  ascension: { cr: 19.2 },
  enablesStellarConduct: true,
  enablesStellarSwirl: true,
  defaultWeaponId: "a_teaspoon_of_transcendence",
  defaultArtifactId: "disenchantment_in_deep_shadow",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ stats }) => {
    // A4「淑女の礼儀作法」: 攻撃力100ごとに熟知+8 (最大+160)
    // 星反応基礎ダメ+14%は E/3CA/Q のチームバフ側で適用し本人二重加算を防止
    const ladyEm = Math.min(160, Math.floor(((stats.atk / 100) * 8) * 100) / 100);
    return {
      em: ladyEm,
    };
  },
  combos: buildSandroneCombos(0),
  getCombos: buildSandroneCombos,
};
