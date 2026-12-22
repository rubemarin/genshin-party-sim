import type { CharacterDef } from "../../../types/sim";

/**
 * ヨォーヨ (Yaoyao) ★4 草 / 長柄武器
 * 公式仕様 (kqmsim yaoyao, Lv10):
 * - E (祥雲団々落清白): 50F(0.83s), CD15s (月桂大根53.86%×10 + 草粒子4 + C1草ダメ+15%)
 * - Q (玉顆珊々月中落): 56F(0.93s), CD20s (206.21% + 桂子仙機大根129.89%×6)
 * - C (重撃): 49F(0.82s) / D・J24F (222.70%)
 * - N1〜N4: 22/22/41/54F
 */
export const yaoyao: CharacterDef = {
  id: "yaoyao",
  name: "ヨォーヨ",
  enName: "Yaoyao",
  element: "dendro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/yaoyao.webp",
  energyCost: 80,
  base: { hp: 12288.65, atk: 212.4, def: 750.77, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "heal" },
  subStatPriority: ["hpPct", "er", "cr"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "祥雲団々落清白 (大根53.9%×10 + 草粒子4 + C1草ダメ+15%)",
      kind: "skill",
      duration: 0.83,
      cooldown: 15,
      cdGroup: "skill",
      particles: [
        { offset: 1.5, element: "dendro", count: 1 },
        { offset: 4.0, element: "dendro", count: 1 },
        { offset: 6.5, element: "dendro", count: 1 },
        { offset: 9.0, element: "dendro", count: 1 },
      ],
      buffs: [
        {
          id: "yaoyao-c1-dendro",
          label: "ヨォーヨC1: 出場キャラ草ダメ+15%",
          target: "active",
          startOffset: 1.2,
          duration: 12,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 1 ? { dmgBonus: { dendro: 15 } } : {}),
        },
      ],
      hits: [],
      offFields: [
        {
          id: "yaoyao-e-radish",
          label: "月桂・投擲型",
          startOffset: 1.2,
          interval: 1.0,
          count: 10,
          hit: { label: "白玉大根", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 0.5386, gauge: 1, icdGroup: "yaoyao-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "玉顆珊々月中落 (206.2% + 桂子仙機大根129.9%×6)",
      kind: "burst",
      duration: 0.93,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.27, label: "玉顆珊々月中落", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.0621, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "yaoyao-q-radish",
          label: "桂子仙機・白玉大根",
          startOffset: 1.0,
          interval: 0.8,
          count: 6,
          hit: { label: "桂子仙機大根", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 1.2989, gauge: 1, icdGroup: "yaoyao-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (222.7%)",
      kind: "charged",
      duration: 0.82,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.227, gauge: 0, icdGroup: "yaoyao-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.37,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0082, gauge: 0, icdGroup: "yaoyao-n" }],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.27, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9378, gauge: 0, icdGroup: "yaoyao-n" }],
        },
        {
          stepDuration: 0.68,
          hits: [
            { offset: 0.2, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6203, gauge: 0, icdGroup: "yaoyao-n" },
            { offset: 0.52, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6513, gauge: 0, icdGroup: "yaoyao-n" },
          ],
        },
        {
          stepDuration: 0.9,
          hits: [{ offset: 0.35, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5405, gauge: 0, icdGroup: "yaoyao-n" }],
        },
      ],
    },
  ],
};
