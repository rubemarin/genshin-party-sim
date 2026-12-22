import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 行秋 (Xingqiu) ★4 水 / 片手剣
 * 公式仕様 (kqmsim xingqiu, Lv10/C3 Lv13):
 * - E (画雨籠山): 67F(1.12s) / D31F / J34F, CD21s (302.4%+344.2% / C5:357%+406% + 水粒子5)
 * - Q (裁雨留虹): 40F(0.67s) / D・J33F, CD20s (剣雨12〜15回×平均2.5〜3.33本 + C2水耐性-15% + C4スキル1.5倍 + C6エネ+15)
 * - C (重撃): 31F(0.52s) / D・J20F (93.5% + 111.0%)
 * - N1〜N5: 18/24/26/28/66F
 */
function buildXingqiuCombos(cons: number): ComboActionDef[] {
  const waveCount = cons >= 2 ? 15 : 12;
  const waveDur = cons >= 2 ? 18 : 15;
  const avgSwords = cons >= 6 ? 3.33 : 2.5;
  const e1 = cons >= 5 ? 3.57 : 3.024;
  const e2 = cons >= 5 ? 4.063 : 3.4416;
  const qPerSword = cons >= 3 ? 1.1533 : 0.9769;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "画雨籠山 (2段斬り + 水粒子5)",
      kind: "skill",
      duration: 1.12,
      cancelDuration: { dash: 0.52, jump: 0.57 },
      cooldown: 21,
      cdGroup: "skill",
      particles: [{ offset: 0.5, element: "hydro", count: 5 }],
      hits: [
        { offset: 0.2, label: "スキル1段", category: "skill", element: "hydro", scaleStat: "atk", multiplier: e1, gauge: 1, icdGroup: "none" },
        { offset: 0.52, label: "スキル2段", category: "skill", element: "hydro", scaleStat: "atk", multiplier: e2, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `裁雨留虹 (${waveDur}秒 剣雨${waveCount}回×平均${avgSwords}本 + C2水耐性-15% + C4スキル1.5x)`,
      kind: "burst",
      duration: 0.67,
      cancelDuration: { dash: 0.55, jump: 0.55 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "xq-c2-res",
          label: "行秋C2: 水耐性-15%",
          target: "party",
          startOffset: 0.8,
          duration: waveDur,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { resShred: { hydro: 15 } } : {},
        },
        ...(cons >= 4
          ? [
              {
                id: "xq-c4-skill",
                label: "行秋C4: 爆発中スキルダメ1.5倍",
                target: "self" as const,
                startOffset: 0.5,
                duration: waveDur,
                stats: { independentMult: { skill: 1.5 } },
              },
            ]
          : []),
      ],
      hits: [],
      offFields: [
        {
          id: "xq-rainswords",
          label: "剣雨追撃",
          startOffset: 1.2,
          interval: 1.05,
          count: waveCount,
          requiresNormalAttack: true,
          hit: {
            label: `剣雨 (×${avgSwords}本平均)`,
            category: "burst",
            element: "hydro",
            scaleStat: "atk",
            multiplier: qPerSword * avgSwords,
            gauge: 1,
            icdGroup: "xq-burst",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (93.5% + 111.0%)",
      kind: "charged",
      duration: 0.52,
      cancelDuration: { dash: 0.33, jump: 0.33 },
      hits: [
        { offset: 0.13, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.935, gauge: 0, icdGroup: "xq-c" },
        { offset: 0.33, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.1101, gauge: 0, icdGroup: "xq-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.3,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.17, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9214, gauge: 0, icdGroup: "xq-n" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9418, gauge: 0, icdGroup: "xq-n" }],
        },
        {
          stepDuration: 0.43,
          hits: [
            { offset: 0.15, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5644, gauge: 0, icdGroup: "xq-n" },
            { offset: 0.32, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5644, gauge: 0, icdGroup: "xq-n" },
          ],
        },
        {
          stepDuration: 0.47,
          hits: [{ offset: 0.28, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1067, gauge: 0, icdGroup: "xq-n" }],
        },
        {
          stepDuration: 1.1,
          hits: [
            { offset: 0.3, label: "通常5-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7089, gauge: 0, icdGroup: "xq-n" },
            { offset: 0.65, label: "通常5-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7089, gauge: 0, icdGroup: "xq-n" },
          ],
        },
      ],
    },
  ];
}

export const xingqiu: CharacterDef = {
  id: "xingqiu",
  name: "行秋",
  enName: "Xingqiu",
  element: "hydro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/xingqiu.webp",
  energyCost: 80,
  base: { hp: 10222.42, atk: 201.78, def: 757.6, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "hydroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 6 ? 15 : 0),
  passive: () => ({ dmgBonus: { hydro: 20 } }),
  combos: buildXingqiuCombos(0),
  getCombos: buildXingqiuCombos,
};
