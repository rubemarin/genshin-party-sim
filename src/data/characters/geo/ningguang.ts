import type { CharacterDef } from "../../../types/sim";

/**
 * 凝光 (Ningguang) ★4 岩 / 法器
 * 公式仕様 (kqmsim ningguang, Lv10):
 * - E (璇璣屏): 60F(1.00s) / D28F / J29F, CD12s (414.72%, 岩粒子3.33 + A4岩ダメ+12%)
 * - Q (天権崩玉): 98F(1.63s), CD12s (156.53%×12発(璇璣屏あり))
 * - C (重撃・星璇3): 46F(0.77s) / D・J32F (313.34% + 星璇89.28%×3)
 * - N (通常): 42F(0.70s) (50.4%×2)
 */
export const ningguang: CharacterDef = {
  id: "ningguang",
  name: "凝光",
  enName: "Ningguang",
  element: "geo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/ningguang.webp",
  energyCost: 40,
  base: { hp: 9787.42, atk: 212.4, def: 573.32, em: 0 },
  ascension: { geoDmg: 24 },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "nighttimewhispersintheechoingwoods",
  defaultMains: { sands: "atkPct", goblet: "geoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "璇璣屏 (414.7% + A4岩ダメ+12% + 岩粒子3.33)",
      kind: "skill",
      duration: 1.0,
      cancelDuration: { dash: 0.47, jump: 0.48 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "geo", count: 3.33 }],
      buffs: [
        {
          id: "ningguang-a4-geo",
          label: "凝光A4: 璇璣屏通過で岩ダメ+12%",
          target: "active",
          startOffset: 0.5,
          duration: 10,
          stats: { dmgBonus: { geo: 12 } },
        },
      ],
      hits: [
        { offset: 0.28, label: "璇璣屏", category: "skill", element: "geo", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "天権崩玉 (156.5%×12発 璇璣屏込み)",
      kind: "burst",
      duration: 1.63,
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.03, label: "天権崩玉", category: "burst", element: "geo", scaleStat: "atk", multiplier: 1.5653, gauge: 1, icdGroup: "ningguang-q", hits: 12, hitInterval: 0.08 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (313.3% + 星璇89.3%×3)",
      kind: "charged",
      duration: 0.77,
      cancelDuration: { dash: 0.53, jump: 0.53 },
      hits: [
        { offset: 0.58, label: "重撃 宝石", category: "charged", element: "geo", scaleStat: "atk", multiplier: 3.1334, gauge: 1, icdGroup: "none" },
        { offset: 0.75, label: "星璇", category: "charged", element: "geo", scaleStat: "atk", multiplier: 0.8928, gauge: 1, icdGroup: "ningguang-jade", hits: 3, hitInterval: 0.06 },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数: 50.4%×2)",
      kind: "normal",
      duration: 0.7,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.7,
          hits: [
            { offset: 0.35, label: "宝石1-1", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.504, gauge: 1, icdGroup: "ningguang-n" },
            { offset: 0.45, label: "宝石1-2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.504, gauge: 1, icdGroup: "ningguang-n" },
          ],
        },
        {
          stepDuration: 0.67,
          hits: [
            { offset: 0.32, label: "宝石2-1", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.504, gauge: 1, icdGroup: "ningguang-n" },
            { offset: 0.42, label: "宝石2-2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.504, gauge: 1, icdGroup: "ningguang-n" },
          ],
        },
        {
          stepDuration: 0.7,
          hits: [
            { offset: 0.35, label: "宝石3-1", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.504, gauge: 1, icdGroup: "ningguang-n" },
            { offset: 0.45, label: "宝石3-2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 0.504, gauge: 1, icdGroup: "ningguang-n" },
          ],
        },
      ],
    },
  ],
};
