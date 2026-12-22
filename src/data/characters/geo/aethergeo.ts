import type { CharacterDef } from "../../../types/sim";

/**
 * 岩主人公 (Traveler Geo) ★5 岩 / 片手剣
 * 公式仕様 (kqmsim traveler/common/geo, Lv10):
 * - E (星落としの剣): 67F(1.12s) / D25F / J24F, CD6s(A1適用) (446.4%, 岩粒子3.33)
 * - Q (岩潮幾重): 51F(0.85s) / D42F / J42F, CD15s (266.4%×4 + C1チーム会心率+10% 15s + C4エネ回復)
 * - C (重撃): 44F(0.73s) / D20F / J20F (110.5% + 120.0%)
 * - N1〜N5: 17/26/32/39/69F (+ A4最終段岩60%)
 */
export const aethergeo: CharacterDef = {
  id: "aethergeo",
  name: "岩主人公(空)",
  enName: "Aether (Geo)",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aethergeo.webp",
  energyCost: 60,
  base: { hp: 10874.91, atk: 212.4, def: 682.52, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "geoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "星落としの剣 (446.4% + 岩粒子3.33 / CD6s)",
      kind: "skill",
      duration: 1.12,
      cancelDuration: { dash: 0.42, jump: 0.4 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 1.03, element: "geo", count: 3.33 }],
      hits: [
        { offset: 1.03, label: "星落としの剣", category: "skill", element: "geo", scaleStat: "atk", multiplier: 4.464, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "岩潮幾重 (266.4%×4 + C1会心率+10% / C4エネ回復)",
      kind: "burst",
      duration: 0.85,
      cancelDuration: { dash: 0.7, jump: 0.7 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 1.0, amount: 15, target: "self" }],
      buffs: [
        {
          id: "aethergeo-c1-cr",
          label: "岩主人公C1: チーム会心率+10%",
          target: "party",
          startOffset: 0.85,
          duration: 15,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 1 ? { cr: 10 } : {}),
        },
      ],
      hits: [
        { offset: 0.85, label: "岩潮幾重", category: "burst", element: "geo", scaleStat: "atk", multiplier: 2.664, gauge: 1, icdGroup: "aethergeo-q", hits: 4, hitInterval: 0.25 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 120.0%)",
      kind: "charged",
      duration: 0.73,
      cancelDuration: { dash: 0.33, jump: 0.33 },
      hits: [
        { offset: 0.15, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "aethergeo-c" },
        { offset: 0.33, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2002, gauge: 0, icdGroup: "aethergeo-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数 + A4最終段岩60%)",
      kind: "normal",
      duration: 0.28,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "aethergeo-n" }],
        },
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "aethergeo-n" }],
        },
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.27, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "aethergeo-n" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.5, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1526, gauge: 0, icdGroup: "aethergeo-n" }],
        },
        {
          stepDuration: 1.15,
          hits: [
            { offset: 0.42, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "aethergeo-n" },
            { offset: 0.45, label: "A4崩落", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.6, gauge: 1, icdGroup: "none" },
          ],
        },
      ],
    },
  ],
};
