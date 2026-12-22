import type { CharacterDef } from "../../../types/sim";

/**
 * 久岐忍 (Kuki Shinobu) ★4 雷 / 片手剣
 * 公式仕様 (kqmsim kuki, Lv10):
 * - E (越祓雷草の輪): 50F(0.83s) / D12F / J11F, CD15s (136.28% + 継続45.43%×10 + A4熟知25%加算 + 雷粒子0.7×5)
 * - Q (御詠鳴神刈山祭): 62F(1.03s), CD15s (HP6.49%×7)
 * - C (重撃): 29F(0.48s), 109.97% + 131.98%
 * - N1〜N4: 19/17/42/57F
 */
export const kukishinobu: CharacterDef = {
  id: "kukishinobu",
  name: "久岐忍",
  enName: "Kuki Shinobu",
  element: "electro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/kukishinobu.webp",
  energyCost: 60,
  base: { hp: 12288.65, atk: 212.4, def: 750.77, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "flowerofparadiselost",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "hpPct", "er"],
  passive: ({ stats }) => ({
    flatDmg: { skill: stats.em * 0.25 },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "越祓雷草の輪 (136.3% + 継続45.4%×10 + A4熟知25%加算 + 雷粒子3.5)",
      kind: "skill",
      duration: 0.83,
      cancelDuration: { dash: 0.2, jump: 0.18 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [
        { offset: 1.5, element: "electro", count: 0.7 },
        { offset: 4.5, element: "electro", count: 0.7 },
        { offset: 7.5, element: "electro", count: 0.7 },
        { offset: 10.5, element: "electro", count: 0.7 },
        { offset: 13.5, element: "electro", count: 0.7 },
      ],
      hits: [
        { offset: 0.18, label: "越祓雷草の輪", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3628, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kukishinobu-e-off",
          label: "越祓草輪 追撃",
          startOffset: 1.5,
          interval: 1.5,
          count: 10,
          hit: { label: "越祓草輪", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.4543, gauge: 1, icdGroup: "kukishinobu-off" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "御詠鳴神刈山祭 (HP6.49%×7)",
      kind: "burst",
      duration: 1.03,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "御詠鳴神刈山祭", category: "burst", element: "electro", scaleStat: "hp", multiplier: 0.0649, gauge: 1, icdGroup: "kuki-q", hits: 7, hitInterval: 0.25 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.0% + 132.0%)",
      kind: "charged",
      duration: 0.48,
      hits: [
        { offset: 0.23, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.0997, gauge: 0, icdGroup: "kuki-c" },
        { offset: 0.42, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.3198, gauge: 0, icdGroup: "kuki-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.32,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.32,
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9639, gauge: 0, icdGroup: "kuki-n" }],
        },
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8806, gauge: 0, icdGroup: "kuki-n" }],
        },
        {
          stepDuration: 0.7,
          hits: [{ offset: 0.22, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.173, gauge: 0, icdGroup: "kuki-n" }],
        },
        {
          stepDuration: 0.95,
          hits: [{ offset: 0.38, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5045, gauge: 0, icdGroup: "kuki-n" }],
        },
      ],
    },
  ],
};
