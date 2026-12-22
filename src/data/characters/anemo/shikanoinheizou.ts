import type { CharacterDef } from "../../../types/sim";

/**
 * 鹿野院平蔵 (Shikanoin Heizou) ★4 風 / 法器
 * 公式仕様 (kqmsim heizou, Lv10):
 * - E (戮心拳 4層変格): 30F(0.50s), CD10s (409.54% + 変格4層409.54% + 正論204.77% = 1023.84%, A4チーム熟知+80, 風粒子2.5, C6 CR+16%/CD+32%)
 * - Q (廻風蹴): 69F(1.15s), CD12s (566.44% + 聚風真眼38.62%×4)
 * - C (重撃): 38F(0.63s) / D・J24F (131.40%)
 * - N1〜N5: 20/17/45/36/66F
 */
export const shikanoinheizou: CharacterDef = {
  id: "shikanoinheizou",
  name: "鹿野院平蔵",
  enName: "Shikanoin Heizou",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/shikanoinheizou.webp",
  energyCost: 40,
  base: { hp: 10657.42, atk: 225.14, def: 683.89, em: 0 },
  ascension: { anemoDmg: 24 },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "atkPct", goblet: "anemoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 6 ? { categoryCr: { skill: 16 }, categoryCd: { skill: 32 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "戮心拳 (4層正論1023.8% + A4チーム熟知+80 + 風粒子2.5)",
      kind: "skill",
      duration: 0.5,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "anemo", count: 2.5 }],
      buffs: [
        {
          id: "heizou-a4-em",
          label: "平蔵A4: チーム熟知+80",
          target: "party",
          startOffset: 0.35,
          duration: 10,
          dynamic: ({ sourceSlot, targetSlot }) =>
            sourceSlot.charId !== targetSlot.charId ? { em: 80 } : {},
        },
      ],
      hits: [
        { offset: 0.33, label: "戮心拳 (4層正論)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 10.2384, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "廻風蹴 (566.4% + 聚風真眼38.6%×4)",
      kind: "burst",
      duration: 1.15,
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.57, label: "廻風蹴", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 5.6644, gauge: 1, icdGroup: "none" },
        { offset: 1.1, label: "聚風真眼", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.3862, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 0.08 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (131.4%)",
      kind: "charged",
      duration: 0.63,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.314, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6745, gauge: 1, icdGroup: "heizou-n" }],
        },
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6633, gauge: 1, icdGroup: "heizou-n" }],
        },
        {
          stepDuration: 0.75,
          hits: [{ offset: 0.35, label: "通常3", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.9191, gauge: 1, icdGroup: "heizou-n" }],
        },
        {
          stepDuration: 0.6,
          hits: [
            { offset: 0.22, label: "通常4-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.2661, gauge: 1, icdGroup: "heizou-n" },
            { offset: 0.32, label: "通常4-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.2927, gauge: 1, icdGroup: "heizou-n" },
            { offset: 0.45, label: "通常4-3", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.3459, gauge: 1, icdGroup: "heizou-n" },
          ],
        },
        {
          stepDuration: 1.1,
          hits: [{ offset: 0.52, label: "通常5", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.1061, gauge: 1, icdGroup: "heizou-n" }],
        },
      ],
    },
  ],
};
