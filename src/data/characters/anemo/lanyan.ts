import type { CharacterDef } from "../../../types/sim";

/**
 * 藍硯 (Lan Yan) ★4 風 / 法器
 * 公式仕様 (kqmsim lanyan, Lv10):
 * - E (鳳跡随翦舞): 33F(0.55s) + 投擲41F, CD16s (環173.26%×3 + シールド + 風粒子3)
 * - Q (月踏む鶴弦): 75F(1.25s) / D72F, CD15s (433.92%×3 + C4チーム熟知+60)
 * - C (重撃): 45F(0.75s) (68.11%×3)
 * - N1〜N4: 20/45/47/63F
 */
export const lanyan: CharacterDef = {
  id: "lanyan",
  name: "藍硯",
  enName: "Lan Yan",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/lanyan.webp",
  energyCost: 60,
  base: { hp: 9243.68, atk: 250.63, def: 580.14, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "em"],
  passive: ({ stats }) => ({
    flatDmg: { skill: stats.em * 3.09, burst: stats.em * 7.74 },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "鳳跡随翦舞 (173.3%×3 + シールド + 風粒子3)",
      kind: "skill",
      duration: 0.75,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.63, element: "anemo", count: 3 }],
      hits: [
        { offset: 0.63, label: "鳳羽環", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.7326, gauge: 1, icdGroup: "lanyan-e", hits: 3, hitInterval: 0.35 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "月踏む鶴弦 (433.9%×3 + C4チーム熟知+60)",
      kind: "burst",
      duration: 1.25,
      cancelDuration: { dash: 1.2 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "lanyan-c4-em",
          label: "藍硯C4: 爆発後チーム熟知+60",
          target: "party",
          startOffset: 0.5,
          duration: 12,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { em: 60 } : {}),
        },
      ],
      hits: [
        { offset: 0.5, label: "月踏む鶴弦", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 4.3392, gauge: 1, icdGroup: "lanyan-q", hits: 3, hitInterval: 0.18 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (68.1%×3)",
      kind: "charged",
      duration: 0.75,
      hits: [
        { offset: 0.7, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 0.6811, gauge: 1, icdGroup: "lanyan-c", hits: 3, hitInterval: 0.12 },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.18, label: "通常1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.7459, gauge: 1, icdGroup: "lanyan-n" }],
        },
        {
          stepDuration: 0.75,
          hits: [
            { offset: 0.28, label: "通常2-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.3674, gauge: 1, icdGroup: "lanyan-n" },
            { offset: 0.62, label: "通常2-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.4491, gauge: 1, icdGroup: "lanyan-n" },
          ],
        },
        {
          stepDuration: 0.78,
          hits: [
            { offset: 0.25, label: "通常3-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.4846, gauge: 1, icdGroup: "lanyan-n" },
            { offset: 0.35, label: "通常3-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.4846, gauge: 1, icdGroup: "lanyan-n" },
          ],
        },
        {
          stepDuration: 1.05,
          hits: [{ offset: 0.67, label: "通常4", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.1621, gauge: 1, icdGroup: "lanyan-n" }],
        },
      ],
    },
  ],
};
