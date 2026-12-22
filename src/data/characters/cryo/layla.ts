import type { CharacterDef } from "../../../types/sim";

/**
 * レイラ (Layla) ★4 氷 / 片手剣
 * 公式仕様 (kqmsim layla, Lv10):
 * - E (垂裳凛然の夜): 41F(0.68s), CD12s (23.04% + 飛星26.50%×8 + シールド + 氷粒子4 + A4飛星HP1.5%加算)
 * - Q (星流揺籠の夢): 65F(1.08s), CD12s (星光弾HP8.37%×8)
 * - C (重撃): 29F(0.48s) / D・J27F (94.35% + 103.87%)
 * - N1〜N3: 19/36/65F
 * - C6: 飛星・星光弾ダメ+40%
 */
export const layla: CharacterDef = {
  id: "layla",
  name: "レイラ",
  enName: "Layla",
  element: "cryo",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/layla.webp",
  energyCost: 40,
  base: { hp: 11092.41, atk: 216.65, def: 655.22, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "cr", "cd", "er"],
  passive: ({ stats, slot }) => ({
    flatDmg: { skill: stats.hp * 0.015 },
    dmgBonus: slot.constellation >= 6 ? { skill: 40, burst: 40 } : {},
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "垂裳凛然の夜 (シールド + 飛星26.5%×8 + 氷粒子4 + A4 HP1.5%加算)",
      kind: "skill",
      duration: 0.68,
      cooldown: 12,
      cdGroup: "skill",
      particles: [
        { offset: 3.5, element: "cryo", count: 2 },
        { offset: 8.5, element: "cryo", count: 2 },
      ],
      hits: [
        { offset: 0.53, label: "垂裳凛然の夜", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.2304, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "layla-stars",
          label: "飛星",
          startOffset: 3.0,
          interval: 1.1,
          count: 8,
          hit: { label: "飛星", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.265, gauge: 1, icdGroup: "layla-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "星流揺籠の夢 (星光弾 HP8.37%×8)",
      kind: "burst",
      duration: 1.08,
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [],
      offFields: [
        {
          id: "layla-q-bolts",
          label: "星光弾",
          startOffset: 1.5,
          interval: 1.5,
          count: 8,
          hit: { label: "星光弾", category: "burst", element: "cryo", scaleStat: "hp", multiplier: 0.0837, gauge: 1, icdGroup: "layla-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (94.4% + 103.9%)",
      kind: "charged",
      duration: 0.48,
      cancelDuration: { dash: 0.45, jump: 0.45 },
      hits: [
        { offset: 0.27, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9435, gauge: 0, icdGroup: "layla-c" },
        { offset: 0.45, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.0387, gauge: 0, icdGroup: "layla-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.32,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.32,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0124, gauge: 0, icdGroup: "layla-n" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.2, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9584, gauge: 0, icdGroup: "layla-n" }],
        },
        {
          stepDuration: 1.08,
          hits: [{ offset: 0.52, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4425, gauge: 0, icdGroup: "layla-n" }],
        },
      ],
    },
  ],
};
