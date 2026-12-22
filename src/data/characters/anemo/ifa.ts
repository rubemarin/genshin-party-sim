import type { CharacterDef } from "../../../types/sim";

/**
 * イファ (Ifa) ★4 風 / 法器
 * 公式仕様 (kqmsim ifa, Lv10):
 * - E (天翔ける守護): 31F(0.52s), CD7.5s (夜魂飛行 + 風粒子4.5)
 * - Q (複合鎮静フィールド): 76F(1.27s), CD15s (915.26% + 鎮静マーク196.13%)
 * - C (重撃): 62F(1.03s) / D・J45F (264.67%)
 * - N1〜N3: 15/20/88F (96.49%/85.44%/134.57%)
 */
export const ifa: CharacterDef = {
  id: "ifa",
  name: "イファ",
  enName: "Ifa",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/ifa.webp",
  energyCost: 60,
  base: { hp: 10081.05, atk: 178.41, def: 605.4, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "天翔ける守護 (夜魂飛行射撃240.0% + 風粒子4.5)",
      kind: "skill",
      duration: 0.52,
      cooldown: 7.5,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 4.5 }],
      hits: [
        { offset: 0.35, label: "援護射撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.4005, gauge: 1, icdGroup: "ifa-e" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "複合鎮静フィールド (915.3% + 鎮静マーク196.1%)",
      kind: "burst",
      duration: 1.27,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.68, label: "複合鎮静フィールド", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 9.1526, gauge: 2, icdGroup: "none" },
        { offset: 1.32, label: "鎮静マーク", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.9613, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (264.7%)",
      kind: "charged",
      duration: 1.03,
      cancelDuration: { dash: 0.75, jump: 0.75 },
      hits: [
        { offset: 0.75, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.6467, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.25,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.17, label: "通常1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.9649, gauge: 1, icdGroup: "ifa-n" }],
        },
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8544, gauge: 1, icdGroup: "ifa-n" }],
        },
        {
          stepDuration: 1.47,
          hits: [{ offset: 0.7, label: "通常3", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.3457, gauge: 1, icdGroup: "ifa-n" }],
        },
      ],
    },
  ],
};
