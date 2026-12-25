import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 閑雲 (Xianyun) ★5 風 / 法器
 * KQMsim (xianyun) 準拠:
 * - E (朝起鶴雲・歩天梯): 14F (E->E/P), CD12s (C1は2チャージ), 44.64% 風
 *   ※E後に P を押すと歩天梯の回数(1〜3回)に応じて自動で「閑雲衝撃波」(208.8% / 266.4% / 607.7% + 風粒子5) へ自動切替
 * - Q (暮集竹星): 99F (Swap), CD18s, 70族, 194.4% + 竹星追撃70.56%×6 + A4落下実数加算(最大9000 / C2 18000) + A1会心率+6%
 * - P (落下攻撃): 51F (Swap), 280.6% 風
 * - C (重撃): 62F (D/J 56F), 221.6% 風
 * - N(x) (通常4段): 17/24/40/91F
 * - C1: E+1チャージ, C2: E後ATK+20% & A4倍率2倍(上限18000), C3: Q Lv+3, C5: E Lv+3, C6: 衝撃波CD+70%
 */
function buildXianyunCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "朝起鶴雲・歩天梯 (最大3回跳躍 / 直後のPが自動で「閑雲衝撃波」へ切替)",
      kind: "skill",
      duration: 0.233,
      cancelDuration: { dash: 0.65, jump: 0.683, walk: 0.717 },
      cooldown: cons >= 1 ? 1.0 : 12,
      cdGroup: "skill",
      hits: [
        { offset: 0.05, label: "歩天梯", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((0.4464 * eMult).toFixed(4)), gauge: 1, icdGroup: "xianyun-e" },
      ],
    },
    {
      id: "se_leap",
      hidden: true,
      shortLabel: "歩天梯",
      name: "歩天梯 (連続跳躍・CD非消費)",
      kind: "skill",
      duration: 0.25,
      hits: [
        { offset: 0.05, label: "歩天梯", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((0.4464 * eMult).toFixed(4)), gauge: 1, icdGroup: "xianyun-e" },
      ],
    },
    {
      id: "sp1",
      hidden: true,
      shortLabel: "閑雲衝撃波(1)",
      name: "閑雲衝撃波 (歩天梯1回: 208.8% + 風粒子5)",
      kind: "normal",
      duration: 0.817,
      cancelDuration: { dash: 0.85, jump: 0.933 },
      particles: [{ offset: 0.583, element: "anemo", count: 5 }],
      hits: [
        { offset: 0.583, label: "閑雲衝撃波(1)", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: Number((2.088 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "sp2",
      hidden: true,
      shortLabel: "閑雲衝撃波(2)",
      name: "閑雲衝撃波 (歩天梯2回: 266.4% + 風粒子5)",
      kind: "normal",
      duration: 0.883,
      cancelDuration: { dash: 0.917, jump: 1.033 },
      particles: [{ offset: 0.667, element: "anemo", count: 5 }],
      hits: [
        { offset: 0.667, label: "閑雲衝撃波(2)", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: Number((2.664 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "sp3",
      hidden: true,
      shortLabel: "閑雲衝撃波(3)",
      name: "閑雲衝撃波 (歩天梯3回: 607.7% + 風粒子5)",
      kind: "normal",
      duration: 1.033,
      cancelDuration: { dash: 1.05, jump: 1.133 },
      particles: [{ offset: 0.767, element: "anemo", count: 5 }],
      hits: [
        { offset: 0.767, label: "閑雲衝撃波(3)", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: Number((6.0768 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "暮集竹星 (A4落下実数加算 最大+9000/C2+18000 & A1会心率+6%)",
      kind: "burst",
      duration: 1.65,
      cancelDuration: { dash: 1.683, jump: 1.717, walk: 1.683 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "xianyun-a4-plunge",
          label: "閑雲A4 仙力助推 (落下実数ダメ加算)",
          target: "party",
          startOffset: 1.25,
          duration: 16,
          dynamic: ({ sourceStats, sourceSlot }) => {
            const isC2 = sourceSlot.constellation >= 2;
            const cap = isC2 ? 18000 : 9000;
            const ratio = isC2 ? 4.0 : 2.0;
            const flat = Math.min(cap, sourceStats.atk * ratio);
            return {
              flatDmg: { plunge: flat },
              categoryCr: { plunge: 6 }, // A1: 落下攻撃CR+4〜10%(平均6%)
            };
          },
        },
      ],
      hits: [
        { offset: 1.25, label: "暮集竹星", category: "burst", element: "anemo", scaleStat: "atk", multiplier: Number((1.944 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "xianyun-starwicker",
          label: "竹星追撃",
          startOffset: 3.0,
          interval: 2.0,
          count: 6,
          hit: { label: "竹星", category: "burst", element: "anemo", scaleStat: "atk", multiplier: Number((0.7056 * qMult).toFixed(4)), gauge: 0, icdGroup: "none" },
        },
      ],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "落下攻撃 (280.6% / E後は自動で「閑雲衝撃波」へ切替)",
      kind: "normal",
      duration: 0.85,
      cancelDuration: { dash: 0.767, walk: 1.117 },
      hits: [
        { offset: 0.767, label: "高空落下攻撃", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 2.8057, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (221.6% 風)",
      kind: "charged",
      duration: 1.033,
      cancelDuration: { dash: 0.933, jump: 0.933 },
      hits: [
        { offset: 0.933, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.2162, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.283,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.7254, gauge: 1, icdGroup: "xianyun-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.7254, gauge: 1, icdGroup: "xianyun-na" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.233, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6994, gauge: 1, icdGroup: "xianyun-na" }],
        },
        {
          stepDuration: 0.667,
          hits: [{ offset: 0.567, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8798, gauge: 1, icdGroup: "xianyun-na" }],
        },
        {
          stepDuration: 1.517,
          hits: [{ offset: 0.633, label: "通常4段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.1685, gauge: 1, icdGroup: "xianyun-na" }],
        },
      ],
    },
  ];
}

export const xianyun: CharacterDef = {
  id: "xianyun",
  name: "閑雲",
  enName: "Xianyun",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/xianyun.png",
  energyCost: 70,
  base: {
    hp: 10409.02,
    atk: 334.85,
    def: 572.57,
    em: 0,
  },
  ascension: {
    atkPct: 28.8,
  },
  defaultWeaponId: "cranesechoingcall",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 2 ? 20 : 0, // C2: スキル後15s 自身攻撃力+20%
    ...(slot.constellation >= 6 ? { categoryCd: { plunge: 70 } } : {}),
  }),
  combos: buildXianyunCombos(0),
  getCombos: buildXianyunCombos,
};
