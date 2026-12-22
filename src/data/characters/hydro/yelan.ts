import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 夜蘭 (Yelan) ★5 水 / 弓
 * KQMsim (yelan) 準拠:
 * - E (絡み合う命の糸): 40F (Swap), CD10s (C1は2チャージ), 40.71%HP + 水粒子4 + C4チームHP+40%
 * - Q (深謀玲瓏賽): 90F (Swap), CD18s, 70族, 13.15%HP + サイコロ8.77%HP×3×14発 + A4出場ダメ+1〜50% + C2追加水矢
 * - C (打破の矢): 42F (D/J 32F), 20.84%HP 水
 * - N(x) (通常4段): 15/21/38/67F (C6時は打破の矢156%×5発)
 * - A1: チーム元素種1〜4でHP+6/12/18/30%, C3: Q Lv+3, C5: E Lv+3
 */
function buildYelanCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "絡み合う命の糸 (40.7%HP + 水粒子4 + C4チームHP最大+40%)",
      kind: "skill",
      duration: 0.667,
      cancelDuration: { dash: 0.683, jump: 0.683 },
      cooldown: cons >= 1 ? 1.0 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.583, element: "hydro", count: 4 }],
      buffs:
        cons >= 4
          ? [
              {
                id: "yelan-c4-hp",
                label: "夜蘭C4: チームHP上限+40%",
                target: "party",
                startOffset: 0.583,
                duration: 25,
                stats: { hpPct: 40 },
              },
            ]
          : undefined,
      hits: [
        { offset: 0.583, label: "命の糸", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.40705 * eMult).toFixed(5)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "深謀玲瓏賽 (サイコロ8.77%HP×3×14発 + A4出場ダメ + C2追加水矢)",
      kind: "burst",
      duration: 1.5,
      cancelDuration: { dash: 1.55, jump: 1.517 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.267, label: "爆発初撃", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.13154 * qMult).toFixed(5)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "yelan-dice-1",
          label: "玲瓏一擲(1)",
          startOffset: 2.0,
          interval: 1.0,
          count: 14,
          hit: { label: "玲瓏一擲", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.0877 * qMult).toFixed(5)), gauge: 1, icdGroup: "none" },
        },
        {
          id: "yelan-dice-23",
          label: "玲瓏一擲(2-3)",
          startOffset: 2.08,
          interval: 1.0,
          count: 14,
          hit: { label: "玲瓏一擲×2", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.1754 * qMult).toFixed(5)), gauge: 0, icdGroup: "none" },
        },
        ...(cons >= 2
          ? [
              {
                id: "yelan-c2-arrow",
                label: "C2 追加水矢",
                startOffset: 2.15,
                interval: 2.0,
                count: 7,
                hit: { label: "C2 追加水矢", category: "burst" as const, element: "hydro" as const, scaleStat: "hp" as const, multiplier: 0.14, gauge: 1, icdGroup: "none" },
              },
            ]
          : []),
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "打破の矢 (20.8%HP 水範囲)",
      kind: "charged",
      duration: 0.7,
      cancelDuration: { dash: 0.533, jump: 0.533 },
      hits: [
        { offset: 0.533, label: "打破の矢", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.20837, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段 / C6時は打破の矢156%)",
      kind: "normal",
      duration: 0.25,
      hits: [
        {
          offset: 0.217,
          label: cons >= 6 ? "C6 打破の矢" : "通常1段",
          category: cons >= 6 ? "charged" : "normal",
          element: cons >= 6 ? "hydro" : "physical",
          scaleStat: cons >= 6 ? "hp" : "atk",
          multiplier: cons >= 6 ? 0.3251 : 0.804,
          gauge: cons >= 6 ? 1 : 0,
          icdGroup: "yelan-na",
        },
      ],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.217, label: cons >= 6 ? "C6 打破の矢1" : "通常1段", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.804, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.217, label: cons >= 6 ? "C6 打破の矢2" : "通常2段", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.772, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.3, label: cons >= 6 ? "C6 打破の矢3" : "通常3段", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 1.018, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" }],
        },
        {
          stepDuration: 1.117,
          hits: [
            { offset: 0.25, label: cons >= 6 ? "C6 打破の矢4" : "通常4段-1", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.642, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" },
            { offset: 0.483, label: cons >= 6 ? "C6 打破の矢5" : "通常4段-2", category: cons >= 6 ? "charged" : "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: cons >= 6 ? "hp" : "atk", multiplier: cons >= 6 ? 0.3251 : 0.642, gauge: cons >= 6 ? 1 : 0, icdGroup: "yelan-na" },
          ],
        },
      ],
    },
  ];
}

export const yelan: CharacterDef = {
  id: "yelan",
  name: "夜蘭",
  enName: "Yelan",
  element: "hydro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/yelan.webp",
  energyCost: 70,
  base: { hp: 14450.17, atk: 243.96, def: 547.98, em: 0 },
  ascension: { cr: 19.2 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "hpPct", "er"],
  passive: ({ partyElements }) => {
    const distinct = new Set(partyElements ?? []).size;
    const hpPct = [0, 6, 12, 18, 30][Math.min(4, distinct)] ?? 18;
    return { hpPct };
  },
  combos: buildYelanCombos(0),
  getCombos: buildYelanCombos,
};
