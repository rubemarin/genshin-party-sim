import type { CharacterDef } from "../../../types/sim";

/**
 * 早柚 (Sayu) ★4 風 / 両手剣
 * 公式仕様 (kqmsim sayu, Lv10):
 * - E (一回押し): 42F(0.70s), CD6s (64.8% + 蹴り285.12%, 風粒子2)
 * - hE (短長押し): 87F(1.45s), CD6.2s (64.8%×2 + 蹴り391.68%, 風粒子3)
 * - Q (嗚呼流・影貉繚乱): 64F(1.07s), CD20s (210.24% + だるま93.6%×7)
 * - N1〜N4: 36/48/52/71F
 */
export const sayu: CharacterDef = {
  id: "sayu",
  name: "早柚",
  enName: "Sayu",
  element: "anemo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/sayu.webp",
  energyCost: 80,
  base: { hp: 11853.66, atk: 244.26, def: 744.63, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "mailedflower",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "em", circlet: "em" },
  subStatPriority: ["er", "em", "atkPct", "cr"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "嗚呼流・風隠急進(一回押し: 64.8% + 蹴り285.1% + 風粒子2)",
      kind: "skill",
      duration: 0.7,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.42, element: "anemo", count: 2 }],
      hits: [
        { offset: 0.12, label: "風々輪", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.648, gauge: 1, icdGroup: "sayu-e" },
        { offset: 0.42, label: "風々輪・舞蹴撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.8512, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "嗚呼流・風隠急進(短長押し: 64.8%×2 + 蹴り391.7% + 風粒子3)",
      kind: "skill",
      duration: 1.45,
      cooldown: 6.2,
      cdGroup: "skill",
      particles: [{ offset: 0.8, element: "anemo", count: 3 }],
      hits: [
        { offset: 0.25, label: "風々輪", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.648, gauge: 1, icdGroup: "sayu-e", hits: 2, hitInterval: 0.3 },
        { offset: 0.8, label: "風々輪・長押し蹴り", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.9168, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "嗚呼流・影貉繚乱 (210.2% + むじむじだるま93.6%×7)",
      kind: "burst",
      duration: 1.07,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.2, label: "影貉繚乱", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.1024, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "sayu-q-daruma",
          label: "むじむじだるま",
          startOffset: 1.8,
          interval: 1.5,
          count: 7,
          hit: { label: "むじむじだるま", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.936, gauge: 1, icdGroup: "sayu-q" },
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.6,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.38, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "sayu-n" }],
        },
        {
          stepDuration: 0.8,
          hits: [{ offset: 0.48, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.411, gauge: 0, icdGroup: "sayu-n" }],
        },
        {
          stepDuration: 0.87,
          hits: [
            { offset: 0.23, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "sayu-n" },
            { offset: 0.43, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "sayu-n" },
          ],
        },
        {
          stepDuration: 1.18,
          hits: [{ offset: 0.58, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.9397, gauge: 0, icdGroup: "sayu-n" }],
        },
      ],
    },
  ],
};
