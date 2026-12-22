import type { CharacterDef } from "../../../types/sim";

/**
 * 七七 (Qiqi) ★5 氷 / 片手剣
 * 公式仕様 (kqmsim qiqi, Lv10):
 * - E (仙法・寒病鬼差): 57F(0.95s) / D6F / J5F, CD30s (初撃172.8% + 継続64.8%×8)
 * - Q (仙法・救苦度厄): 112F(1.87s), CD20s (512.64%)
 * - C (重撃): 29F(0.48s), 127.16%×2
 * - N1〜N5: 14/21/33/28/53F
 * - C1: お札命中時エネ回復 / C2: 氷影響敵へ通常・重撃+15%
 */
export const qiqi: CharacterDef = {
  id: "qiqi",
  name: "七七",
  enName: "Qiqi",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/qiqi.webp",
  energyCost: 80,
  base: { hp: 12368.37, atk: 287.01, def: 922.27, em: 0 },
  ascension: { heal: 22.15 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["er", "atkPct", "cr"],
  passive: ({ slot }) => ({
    dmgBonus: slot.constellation >= 2 ? { normal: 15, charged: 15 } : {},
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "仙法・寒病鬼差 (初撃172.8% + 継続64.8%×8)",
      kind: "skill",
      duration: 0.95,
      cancelDuration: { dash: 0.1, jump: 0.08 },
      cooldown: 30,
      cdGroup: "skill",
      particles: [],
      hits: [
        { offset: 0.53, label: "仙法・寒病鬼差", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.728, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "qiqi-e-off",
          label: "寒病鬼差 継続",
          startOffset: 2.0,
          interval: 1.7,
          count: 8,
          hit: { label: "寒病鬼差", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.648, gauge: 1, icdGroup: "qiqi-off" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "仙法・救苦度厄 (512.6% + 度厄のお札)",
      kind: "burst",
      duration: 1.87,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.37, label: "仙法・救苦度厄", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 5.1264, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (127.2%×2)",
      kind: "charged",
      duration: 0.48,
      hits: [
        { offset: 0.25, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2716, gauge: 0, icdGroup: "qiqi-c" },
        { offset: 0.48, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2716, gauge: 0, icdGroup: "qiqi-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.23,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.23,
          hits: [{ offset: 0.18, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7463, gauge: 0, icdGroup: "qiqi-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.17, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7684, gauge: 0, icdGroup: "qiqi-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [
            { offset: 0.15, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4777, gauge: 0, icdGroup: "qiqi-n" },
            { offset: 0.33, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4777, gauge: 0, icdGroup: "qiqi-n" },
          ],
        },
        {
          stepDuration: 0.47,
          hits: [
            { offset: 0.13, label: "通常4-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4879, gauge: 0, icdGroup: "qiqi-n" },
            { offset: 0.3, label: "通常4-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4879, gauge: 0, icdGroup: "qiqi-n" },
          ],
        },
        {
          stepDuration: 0.88,
          hits: [{ offset: 0.27, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2461, gauge: 0, icdGroup: "qiqi-n" }],
        },
      ],
    },
  ],
};
