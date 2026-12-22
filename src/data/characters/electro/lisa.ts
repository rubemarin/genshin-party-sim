import type { CharacterDef } from "../../../types/sim";

/**
 * リサ (Lisa) ★4 雷 / 法器
 * 公式仕様 (kqmsim lisa, Lv10):
 * - E (蒼雷・一回押し): 20F(0.33s), CD1s (144.0%)
 * - hE (蒼雷・長押し3層): 117F(1.95s), CD16s (876.96%, 雷粒子5)
 * - Q (薔薇の雷光): 56F(0.93s), CD20s (65.81%×29 + A4敵防御-15% 15s)
 * - C (重撃): 90F(1.50s) / D・J70F (318.82%)
 * - N1〜N4: 30/20/40/57F
 */
export const lisa: CharacterDef = {
  id: "lisa",
  name: "リサ",
  enName: "Lisa",
  element: "electro",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/lisa.webp",
  energyCost: 80,
  base: { hp: 9569.93, atk: 231.51, def: 573.32, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "蒼雷・一回押し (144.0% / CD1s)",
      kind: "skill",
      duration: 0.33,
      cooldown: 1,
      cdGroup: "skill",
      hits: [
        { offset: 0.37, label: "蒼雷", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.44, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "蒼雷・長押し3層 (877.0% + 雷粒子5)",
      kind: "skill",
      duration: 1.95,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 1.95, element: "electro", count: 5 }],
      hits: [
        { offset: 1.95, label: "蒼雷・長押し3層", category: "skill", element: "electro", scaleStat: "atk", multiplier: 8.7696, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "薔薇の雷光 (65.8%×29 + A4敵防御力-15% 15s)",
      kind: "burst",
      duration: 0.93,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "lisa-a4-def",
          label: "リサA4: 敵防御力-15%",
          target: "party",
          startOffset: 0.93,
          duration: 15,
          stats: { defShred: 15 },
        },
      ],
      hits: [
        { offset: 0.93, label: "薔薇の雷光 初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.6581, gauge: 1, icdGroup: "lisa-q" },
      ],
      offFields: [
        {
          id: "lisa-q-off",
          label: "薔薇の雷光 放電",
          startOffset: 1.43,
          interval: 0.5,
          count: 28,
          hit: { label: "薔薇の雷光 放電", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.6581, gauge: 1, icdGroup: "lisa-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (318.8%)",
      kind: "charged",
      duration: 1.5,
      cancelDuration: { dash: 1.17, jump: 1.17 },
      hits: [
        { offset: 1.17, label: "重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 3.1882, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.43, label: "通常1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7128, gauge: 1, icdGroup: "lisa-n" }],
        },
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.3, label: "通常2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.6466, gauge: 1, icdGroup: "lisa-n" }],
        },
        {
          stepDuration: 0.67,
          hits: [{ offset: 0.28, label: "通常3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7704, gauge: 1, icdGroup: "lisa-n" }],
        },
        {
          stepDuration: 0.95,
          hits: [{ offset: 0.52, label: "通常4", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.9893, gauge: 1, icdGroup: "lisa-n" }],
        },
      ],
    },
  ],
};
