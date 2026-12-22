import type { CharacterDef } from "../../../types/sim";

/**
 * 北斗 (Beidou) ★4 雷 / 両手剣
 * 公式仕様 (kqmsim beidou, Lv10):
 * - E (浪追い・短押し): 44F(0.73s) / D・J24F, CD7.5s (218.88%, 雷粒子2)
 * - hE (浪追い・ジャストカウンター): 44F(0.73s), CD7.5s (794.88%, 雷粒子4)
 * - Q (雷斫り): 46F(0.77s), CD20s (218.88% + 閃雷172.8%×12 + C6雷耐性-15%)
 * - N1〜N5: 31/36/54/36/96F
 */
export const beidou: CharacterDef = {
  id: "beidou",
  name: "北斗",
  enName: "Beidou",
  element: "electro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/beidou.webp",
  energyCost: 80,
  base: { hp: 13049.9, atk: 225.14, def: 648.4, em: 0 },
  ascension: { electroDmg: 24 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "浪追い・短押し (218.9% + 雷粒子2)",
      kind: "skill",
      duration: 0.73,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      cooldown: 7.5,
      cdGroup: "skill",
      particles: [{ offset: 0.38, element: "electro", count: 2 }],
      hits: [
        { offset: 0.38, label: "浪追い", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.1888, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "浪追い・完全カウンター (794.9% + 雷粒子4)",
      kind: "skill",
      duration: 0.73,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      cooldown: 7.5,
      cdGroup: "skill",
      particles: [{ offset: 0.38, element: "electro", count: 4 }],
      hits: [
        { offset: 0.38, label: "浪追い・完全反撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 7.9488, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "雷斫り (218.9% + 閃雷172.8%×12 + C6雷耐性-15%)",
      kind: "burst",
      duration: 0.77,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "beidou-c6-shred",
          label: "北斗C6: 爆発中敵の雷耐性-15%",
          target: "party",
          startOffset: 0.5,
          duration: 15,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 6 ? { resShred: { electro: 15 } } : {},
        },
      ],
      hits: [
        { offset: 0.47, label: "雷斫り", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.1888, gauge: 4, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "beidou-q-off",
          label: "閃雷追撃",
          startOffset: 1.5,
          interval: 1.0,
          count: 12,
          requiresNormalAttack: true,
          hit: { label: "閃雷", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.728, gauge: 1, icdGroup: "beidou-qoff" },
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.52,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.52,
          hits: [{ offset: 0.38, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4059, gauge: 0, icdGroup: "beidou-n" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.37, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4008, gauge: 0, icdGroup: "beidou-n" }],
        },
        {
          stepDuration: 0.9,
          hits: [{ offset: 0.75, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7459, gauge: 0, icdGroup: "beidou-n" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.42, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7102, gauge: 0, icdGroup: "beidou-n" }],
        },
        {
          stepDuration: 1.6,
          hits: [{ offset: 0.72, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.2168, gauge: 0, icdGroup: "beidou-n" }],
        },
      ],
    },
  ],
};
