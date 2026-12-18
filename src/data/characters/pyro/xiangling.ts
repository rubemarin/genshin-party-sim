import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 香菱 (Xiangling) ★4 炎 / 長柄武器
 * 公式仕様 (kqmsim xiangling):
 * - E (グゥオパァー出撃): 4回火吹き(各200.3% ATK, ICDなし, 各炎粒子1)、C1で炎耐性-15%(6s)
 * - Q (旋火輪): 初撃3段(129.6% + 158.4% + 197.3%) + 旋火輪追撃(238% ATK, ICDなし!)
 *   - 無凸〜C3: 10秒(約10ヒット) / C4以上: 14秒(約14ヒット)
 *   - C6: 旋火輪継続中、チーム全員の炎元素ダメージ+15%
 */
function buildXianglingCombos(cons: number): ComboActionDef[] {
  const pyronadoCount = cons >= 4 ? 14 : 10;
  const pyronadoDur = cons >= 4 ? 14 : 10;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "グゥオパァー出撃 (火吹き4回 + C1炎耐性-15% + 炎粒子4)",
      kind: "skill",
      duration: 0.63,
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
          hit: {
            label: "グゥオパァー",
            category: "skill",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 2.003,
            gauge: 1,
            icdGroup: "none",
          },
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
        { offset: 0.85, label: "旋火輪 初撃3", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.9728, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "xiangling-q-off",
          label: "旋火輪",
          startOffset: 1.4,
          interval: 1.0,
          count: pyronadoCount,
          hit: {
            label: "旋火輪",
            category: "burst",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 2.38,
            gauge: 1,
            icdGroup: "none",
          },
        },
      ],
    },
    {
      id: "n3c",
      shortLabel: "N3C",
      name: "通常連撃 + 重撃",
      kind: "normal",
      duration: 2.2,
      hits: [
        { offset: 0.3, label: "通常連撃", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8313, gauge: 0, icdGroup: "xiangling-n", hits: 4, hitInterval: 0.42 },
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
