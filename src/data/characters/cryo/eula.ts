import type { CharacterDef } from "../../../types/sim";

/**
 * エウルア (Eula) ★5 氷 / 両手剣
 * 公式仕様 (kqmsim eula):
 * - E (氷潮の渦): 長押しで物理・氷耐性-25%(7s) + 氷渦の剣(A1: 光臨の剣の50%)
 * - Q (氷浪の光剣): 初撃442.1%氷 + 7秒後に光臨の剣(物理: 基礎725.6% + 148.2%×13層 = 2652%物理!)
 * - C1: 物理ダメ+30%(6s)
 */
export const eula: CharacterDef = {
  id: "eula",
  name: "エウルア",
  enName: "Eula",
  element: "cryo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/eula.webp",
  energyCost: 80,
  base: { hp: 13225.58, atk: 342.03, def: 750.88, em: 0 },
  ascension: { cd: 38.4 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "atk_2_2",
  defaultMains: { sands: "atkPct", goblet: "physDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 1 ? { dmgBonus: { physical: 30 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "氷潮の渦 (物理・氷耐性-25% + 氷粒子2.5)",
      kind: "skill",
      duration: 0.48,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 2.5 }],
      buffs: [
        {
          id: "eula-e-shred",
          label: "エウルアE: 物理・氷耐性-25%",
          target: "party",
          startOffset: 0.35,
          duration: 7,
          stats: { resShred: { physical: 25, cryo: 25 } },
        },
      ],
      hits: [
        { offset: 0.35, label: "氷潮の渦", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.6352, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "氷浪の光剣 (初撃442%氷 + 7秒後 光臨の剣 物理2652%)",
      kind: "burst",
      duration: 2.0,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "氷浪の光剣 初撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 4.4208, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "eula-lightfall",
          label: "光臨の剣(物理大爆発)",
          startOffset: 8.5,
          interval: 1.0,
          count: 1,
          hit: { label: "光臨の剣", category: "burst", element: "physical", scaleStat: "atk", multiplier: 7.2556, gauge: 0, icdGroup: "none" },
        },
      ],
    },
    {
      id: "n3c",
      shortLabel: "コンボ",
      name: "物理通常連撃 (N4→長E→N4)",
      kind: "normal",
      duration: 6.5,
      hits: [
        { offset: 0.3, label: "物理通常連撃", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7738, gauge: 0, icdGroup: "eula-n", hits: 10, hitInterval: 0.52 },
      ],
    },
  ],
};
