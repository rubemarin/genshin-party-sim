import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 香菱 (Xiangling) ★4 炎 / 長柄武器
 * 公式仕様 (kqmsim xiangling, Lv10/C3 Lv13):
 * - E (グゥオパァー出撃): 38F(0.63s) / D・J14F, CD12s (200.3%×4, ICDなし, 各炎粒子1, C1炎耐性-15%)
 * - Q (旋火輪): 79F(1.32s), CD20s (初撃3段 + 旋火輪201.6%/C3:238%×10/C4:14回, ICDなし, C6炎ダメ+15%)
 * - C (重撃): 66F(1.10s) / D・J24F (240.55%)
 * - N1〜N5: 20/17/28/37/70F
 */
function buildXianglingCombos(cons: number): ComboActionDef[] {
  const pyronadoCount = cons >= 4 ? 14 : 10;
  const pyronadoDur = cons >= 4 ? 14 : 10;
  const spinMult = cons >= 3 ? 2.38 : 2.016;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "グゥオパァー出撃 (火吹き4回 + C1炎耐性-15% + 炎粒子4)",
      kind: "skill",
      duration: 0.63,
      cancelDuration: { dash: 0.23, jump: 0.23 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [
        { offset: 1.5, element: "pyro", count: 1 },
        { offset: 3.0, element: "pyro", count: 1 },
        { offset: 4.5, element: "pyro", count: 1 },
        { offset: 6.0, element: "pyro", count: 1 },
      ],
      buffs: [
        {
          id: "xiangling-c1-shred",
          label: "香菱C1: 炎耐性-15%",
          target: "party",
          startOffset: 1.5,
          duration: 10,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 1 ? { resShred: { pyro: 15 } } : {},
        },
      ],
      hits: [],
      offFields: [
        {
          id: "xiangling-guoba",
          label: "グゥオパァー火吹き",
          startOffset: 1.5,
          interval: 1.5,
          count: 4,
          hit: { label: "グゥオパァー", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.003, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `旋火輪 (初撃3段 + 追撃${pyronadoCount}回 ICDなし + C6炎ダメ+15%)`,
      kind: "burst",
      duration: 1.32,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "xiangling-c6-pyro",
          label: "香菱C6: 旋火輪中チーム炎ダメ+15%",
          target: "party",
          startOffset: 0.85,
          duration: pyronadoDur,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 6 ? { dmgBonus: { pyro: 15 } } : {},
        },
      ],
      hits: [
        { offset: 0.3, label: "旋火輪 初撃1", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.296, gauge: 1, icdGroup: "none" },
        { offset: 0.55, label: "旋火輪 初撃2", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.584, gauge: 1, icdGroup: "none" },
        { offset: 0.95, label: "旋火輪 初撃3", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.9728, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "xiangling-q-off",
          label: "旋火輪",
          startOffset: 1.4,
          interval: 1.0,
          count: pyronadoCount,
          hit: { label: "旋火輪", category: "burst", element: "pyro", scaleStat: "atk", multiplier: spinMult, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (240.6%)",
      kind: "charged",
      duration: 1.1,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.4055, gauge: 0, icdGroup: "xl-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8313, gauge: 0, icdGroup: "xl-n" }],
        },
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.13, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.833, gauge: 0, icdGroup: "xl-n" }],
        },
        {
          stepDuration: 0.47,
          hits: [
            { offset: 0.18, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5151, gauge: 0, icdGroup: "xl-n" },
            { offset: 0.3, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5151, gauge: 0, icdGroup: "xl-n" },
          ],
        },
        {
          stepDuration: 0.62,
          hits: [
            { offset: 0.08, label: "通常4-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.2788, gauge: 0, icdGroup: "xl-n" },
            { offset: 0.25, label: "通常4-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.2788, gauge: 0, icdGroup: "xl-n" },
            { offset: 0.4, label: "通常4-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.2788, gauge: 0, icdGroup: "xl-n" },
            { offset: 0.48, label: "通常4-4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.2788, gauge: 0, icdGroup: "xl-n" },
          ],
        },
        {
          stepDuration: 1.17,
          hits: [{ offset: 0.35, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4042, gauge: 0, icdGroup: "xl-n" }],
        },
      ],
    },
  ];
}

export const xiangling: CharacterDef = {
  id: "xiangling",
  name: "香菱",
  enName: "Xiangling",
  element: "pyro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/xiangling.webp",
  energyCost: 80,
  base: { hp: 10874.91, atk: 225.14, def: 668.87, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "thecatch",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "er", "em", "atkPct"],
  combos: buildXianglingCombos(0),
  getCombos: buildXianglingCombos,
};
