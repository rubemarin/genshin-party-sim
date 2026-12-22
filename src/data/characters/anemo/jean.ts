import type { CharacterDef } from "../../../types/sim";

/**
 * ジン (Jean) ★5 風 / 片手剣
 * 公式仕様 (kqmsim jean, Lv10):
 * - E (風圧剣): 45F(0.75s) / D28F / J28F, CD6s (525.6%, 風粒子3)
 * - Q (蒲公英の風): 88F(1.47s), CD20s (764.64% + 出入り141.12%×2 + A4自身エネ+16 + C4風耐性-40%)
 * - C (重撃): 39F(0.65s), 320.28%
 * - N1〜N5: 22/14/28/44/68F
 */
export const jean: CharacterDef = {
  id: "jean",
  name: "ジン",
  enName: "Jean",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/jean.webp",
  energyCost: 80,
  base: { hp: 14695.09, atk: 239.18, def: 768.55, em: 0 },
  ascension: { heal: 22.15 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "風圧剣 (525.6% + 風粒子3)",
      kind: "skill",
      duration: 0.75,
      cancelDuration: { dash: 0.47, jump: 0.47 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 3 }],
      hits: [
        { offset: 0.35, label: "風圧剣", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 5.256, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "蒲公英の風 (764.6% + A4自身エネ+16 / C4風耐性-40%)",
      kind: "burst",
      duration: 1.47,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 0.68, amount: 16, target: "self" }],
      buffs: [
        {
          id: "jean-c4-shred",
          label: "ジンC4: エリア内敵の風耐性-40%",
          target: "party",
          startOffset: 0.68,
          duration: 10,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 4 ? { resShred: { anemo: 40 } } : {},
        },
      ],
      hits: [
        { offset: 0.68, label: "蒲公英の風", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 7.6464, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (320.3%)",
      kind: "charged",
      duration: 0.65,
      cancelDuration: { dash: 0.6, jump: 0.6 },
      hits: [
        { offset: 0.6, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 3.2028, gauge: 0, icdGroup: "jean-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.37,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9554, gauge: 0, icdGroup: "jean-n" }],
        },
        {
          stepDuration: 0.23,
          hits: [{ offset: 0.1, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.901, gauge: 0, icdGroup: "jean-n" }],
        },
        {
          stepDuration: 0.47,
          hits: [{ offset: 0.28, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1917, gauge: 0, icdGroup: "jean-n" }],
        },
        {
          stepDuration: 0.73,
          hits: [{ offset: 0.62, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3022, gauge: 0, icdGroup: "jean-n" }],
        },
        {
          stepDuration: 1.13,
          hits: [{ offset: 0.42, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5657, gauge: 0, icdGroup: "jean-n" }],
        },
      ],
    },
  ],
};
