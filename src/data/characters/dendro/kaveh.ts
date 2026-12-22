import type { CharacterDef } from "../../../types/sim";

/**
 * カーヴェ (Kaveh) ★4 草 / 両手剣
 * 公式仕様 (kqmsim kaveh, Lv10):
 * - E (精緻なる絵図): 44F(0.73s) / D・J34F, CD6s (367.2%, 草粒子2)
 * - Q (ムカルナスの描像): 42F(0.70s), CD20s (288.0% + 開花ダメ+49.5% + 草付与12s + A4熟知+100)
 * - N1〜N4: 35/35/42/67F (草付与想定)
 * - C4: 開花ダメ+60%
 */
export const kaveh: CharacterDef = {
  id: "kaveh",
  name: "カーヴェ",
  enName: "Kaveh",
  element: "dendro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/kaveh.webp",
  energyCost: 80,
  base: { hp: 11962.41, atk: 233.64, def: 750.77, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "mailedflower",
  defaultArtifactId: "flowerofparadiselost",
  defaultMains: { sands: "er", goblet: "em", circlet: "em" },
  subStatPriority: ["er", "em", "cr", "cd"],
  passive: ({ slot }) => ({
    em: 100, // A4: 爆発中通常命中で最大熟知+100
    reactionDmgBonus: {
      bloom: 49.5 + (slot.constellation >= 4 ? 60 : 0),
    },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "精緻なる絵図 (367.2% + 草原核即起爆 + 草粒子2)",
      kind: "skill",
      duration: 0.73,
      cancelDuration: { dash: 0.57, jump: 0.57 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.58, element: "dendro", count: 2 }],
      hits: [
        { offset: 0.58, label: "精緻なる絵図", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 3.672, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "ムカルナスの描像 (288.0% + 開花ダメ+49.5% + 草付与12s)",
      kind: "burst",
      duration: 0.7,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.6, label: "ムカルナスの描像", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.88, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数 / 草付与)",
      kind: "normal",
      duration: 0.58,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.58,
          hits: [{ offset: 0.45, label: "草通常1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.506, gauge: 1, icdGroup: "kaveh-n" }],
        },
        {
          stepDuration: 0.58,
          hits: [{ offset: 0.37, label: "草通常2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.3766, gauge: 1, icdGroup: "kaveh-n" }],
        },
        {
          stepDuration: 0.7,
          hits: [{ offset: 0.55, label: "草通常3", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.6656, gauge: 1, icdGroup: "kaveh-n" }],
        },
        {
          stepDuration: 1.12,
          hits: [{ offset: 0.67, label: "草通常4", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 2.0299, gauge: 1, icdGroup: "kaveh-n" }],
        },
      ],
    },
  ],
};
