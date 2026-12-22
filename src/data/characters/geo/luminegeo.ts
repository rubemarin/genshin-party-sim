import type { CharacterDef } from "../../../types/sim";

/**
 * 岩主人公(蛍) (Lumine - Geo) ★5 岩 / 片手剣
 * 公式仕様 (kqmsim traveler/common/geo, gender=1, Lv10):
 * - E (星落としの剣): 65F(1.083s) / D23F / J24F, CD6s(A1適用) (446.4%, 岩粒子3.33)
 * - Q (岩潮幾重): 49F(0.817s) / D42F / J42F, CD15s (266.4%×4 + C1チーム会心率+10% 15s + C4エネ回復)
 * - C (重撃): 58F(0.967s) / Swap・D・J 25F(0.417s) (110.5% + 142.8% 蛍仕様)
 * - N1〜N5: 24/21/27/38/64F (+ A4最終段岩60%, ヒット 20F)
 */
export const luminegeo: CharacterDef = {
  id: "luminegeo",
  name: "岩主人公(蛍)",
  enName: "Lumine (Geo)",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/lumine.png",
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
      duration: 1.083,
      cancelDuration: { dash: 0.383, jump: 0.4 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 1.033, element: "geo", count: 3.33 }],
      hits: [
        { offset: 1.033, label: "星落としの剣", category: "skill", element: "geo", scaleStat: "atk", multiplier: 4.464, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "岩潮幾重 (266.4%×4 + C1会心率+10% / C4エネ回復)",
      kind: "burst",
      duration: 0.817,
      cancelDuration: { dash: 0.7, jump: 0.7 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 1.0, amount: 15, target: "self" }],
      buffs: [
        {
          id: "luminegeo-c1-cr",
          label: "岩主人公(蛍)C1: チーム会心率+10%",
          target: "party",
          startOffset: 0.85,
          duration: 15,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 1 ? { cr: 10 } : {}),
        },
      ],
      hits: [
        { offset: 0.85, label: "岩潮幾重", category: "burst", element: "geo", scaleStat: "atk", multiplier: 2.664, gauge: 1, icdGroup: "luminegeo-q", hits: 4, hitInterval: 0.25 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 142.8%)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "luminegeo-c" },
        { offset: 0.417, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "luminegeo-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数 + A4最終段岩60%)",
      kind: "normal",
      duration: 0.4,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.267, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "luminegeo-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.167, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "luminegeo-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.317, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "luminegeo-n" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.383, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1526, gauge: 0, icdGroup: "luminegeo-n" }],
        },
        {
          stepDuration: 1.067,
          hits: [
            { offset: 0.233, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "luminegeo-n" },
            { offset: 0.333, label: "A4崩落", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.6, gauge: 1, icdGroup: "none" },
          ],
        },
      ],
    },
  ],
};
