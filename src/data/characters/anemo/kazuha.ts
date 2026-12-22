import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 楓原万葉 (Kaedehara Kazuha) ★5 風 / 片手剣
 * KQMsim (kazuha) 準拠:
 * - E (千早振る・一回押し): 24F (E->P), CD6s (C1: 5.4s), 345.6% + 風粒子3 + A4拡散ダメバフ
 * - hE (千早振る・長押し): 58F (hE->P), CD9s (C1: 8.1s), 469.4% + 風粒子4 + A4拡散ダメバフ
 * - P (落下攻撃・乱れ嵐斬): 50F (Swap, D 43F), 404.0% 風
 * - Q (万葉の一刀): 90F (Swap), CD15s, 60族, 472.3% + 流風秋野216%×5 + A4拡散バフ + C2熟知+200 (+ C1 E CTリセット)
 * - C (重撃): 28F (D/J 20F), 150%×2
 * - N(x) (通常5段): 21/20/33/38/72F
 */
function buildKazuhaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  const a4Buff = (startOffset: number, duration: number) => ({
    id: "kazuha-a4-dmg",
    label: "万葉A4: 拡散元素ダメバフ (EM×0.04%)",
    target: "party" as const,
    startOffset,
    duration,
    dynamic: ({ sourceStats, partyElements }: { sourceStats: { em: number }; partyElements?: string[] }) => {
      const val = Number((sourceStats.em * 0.04).toFixed(2));
      const els = partyElements ?? [];
      const dmgBonus: Record<string, number> = {};
      for (const el of ["pyro", "hydro", "electro", "cryo"] as const) {
        if (els.includes(el)) dmgBonus[el] = val;
      }
      return { dmgBonus };
    },
  });

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "千早振る・一回押し (345.6% + 風粒子3 + A4拡散バフ)",
      kind: "skill",
      duration: 0.4,
      cooldown: cons >= 1 ? 5.4 : 6,
      cdGroup: "skill",
      particles: [{ offset: 0.2, element: "anemo", count: 3 }],
      buffs: [a4Buff(0.167, 8)],
      hits: [
        { offset: 0.167, label: "千早振る(一回)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((3.456 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "千早振る・長押し (469.4% + 風粒子4 + A4拡散バフ)",
      kind: "skill",
      duration: 0.967,
      cooldown: cons >= 1 ? 8.1 : 9,
      cdGroup: "skill",
      particles: [{ offset: 0.55, element: "anemo", count: 4 }],
      buffs: [a4Buff(0.55, 8)],
      hits: [
        { offset: 0.55, label: "千早振る(長押し)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((4.6944 * eMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "落下攻撃・乱れ嵐斬 (404.0% 風)",
      kind: "normal",
      duration: 0.833,
      cancelDuration: { dash: 0.717, jump: 0.833 },
      hits: [
        { offset: 0.6, label: "乱れ嵐斬(落下)", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.0402, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "万葉の一刀 (472.3% + 流風秋野216%×5 + A4バフ + C2熟知+200)",
      kind: "burst",
      duration: 1.5,
      cancelDuration: { dash: 1.533, jump: 1.55 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      ...(cons >= 1 ? { reducesCd: { cdGroup: "skill", amount: 10 } } : {}),
      buffs: [
        a4Buff(1.367, 12),
        {
          id: "kazuha-c2",
          label: "万葉C2: 領域内熟知+200",
          target: "party",
          startOffset: 1.367,
          duration: 8,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { em: 200 } : {}),
        },
      ],
      hits: [
        { offset: 1.367, label: "一刀初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: Number((4.7232 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kazuha-q-dot",
          label: "流風秋野",
          startOffset: 2.5,
          interval: 2.0,
          count: 5,
          hit: {
            label: "流風秋野 追撃",
            category: "burst",
            element: "anemo",
            scaleStat: "atk",
            multiplier: Number((2.16 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "none",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (147.6%×2)",
      kind: "charged",
      duration: 0.467,
      cancelDuration: { dash: 0.333, jump: 0.333 },
      hits: [
        { offset: 0.333, label: "重撃-1", category: "charged", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.85, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-ca" },
        { offset: 0.333, label: "重撃-2", category: "charged", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 1.47, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.35,
      hits: [
        { offset: 0.217, label: "通常1段", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.889, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.217, label: "通常1段", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.889, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" }],
        },
        {
          stepDuration: 0.333,
          hits: [{ offset: 0.183, label: "通常2段", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.894, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" }],
        },
        {
          stepDuration: 0.55,
          hits: [
            { offset: 0.267, label: "通常3段-1", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.51, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" },
            { offset: 0.417, label: "通常3段-2", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.612, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" },
          ],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.25, label: "通常4段", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 1.2, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" }],
        },
        {
          stepDuration: 1.2,
          hits: [
            { offset: 0.25, label: "通常5段-1", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.5, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" },
            { offset: 0.317, label: "通常5段-2", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.5, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" },
            { offset: 0.45, label: "通常5段-3", category: "normal", element: cons >= 6 ? "anemo" : "physical", scaleStat: "atk", multiplier: 0.5, gauge: cons >= 6 ? 1 : 0, icdGroup: "kazuha-na" },
          ],
        },
      ],
    },
  ];
}

export const kazuha: CharacterDef = {
  id: "kazuha",
  name: "楓原万葉",
  enName: "Kaedehara Kazuha",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/kazuha.png",
  energyCost: 60,
  base: { hp: 13348.04, atk: 296.58, def: 806.98, em: 0 },
  ascension: { em: 115.2 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  passive: ({ stats, slot }) => ({
    ...(slot.constellation >= 6
      ? { dmgBonus: { normal: stats.em * 0.2, charged: stats.em * 0.2, plunge: stats.em * 0.2 } }
      : {}),
  }),
  combos: buildKazuhaCombos(0),
  getCombos: buildKazuhaCombos,
};
