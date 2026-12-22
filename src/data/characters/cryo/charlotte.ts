import type { CharacterDef } from "../../../types/sim";

/**
 * シャルロット (Charlotte) ★4 氷 / 法器
 * 公式仕様 (kqmsim charlotte, Lv10):
 * - E (一回押し): 41F(0.68s), CD12s (120.96% + 継続70.56%×4, 氷粒子3)
 * - hE (長押し): 134F(2.23s), CD18s (250.56% + 継続73.08%×8, 氷粒子5)
 * - Q (スチルフォト): 68F(1.13s) / D57F, CD20s (139.71% + 継続11.64%×8 + 全体回復)
 * - C (重撃): 60F(1.00s) / D21F (180.92%)
 * - N1〜N3: 23/35/70F
 */
export const charlotte: CharacterDef = {
  id: "charlotte",
  name: "シャルロット",
  enName: "Charlotte",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/charlotte.webp",
  energyCost: 80,
  base: { hp: 10766.17, atk: 173.1, def: 546.02, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuscodex",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["er", "atkPct", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "フレーミング・氷点法(一回押し: 121% + 70.6%×4 + 氷粒子3)",
      kind: "skill",
      duration: 0.68,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.52, element: "cryo", count: 3 }],
      hits: [
        { offset: 0.52, label: "氷点法", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.2096, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "charlotte-e-mark",
          label: "スナップシルエット",
          startOffset: 1.5,
          interval: 1.5,
          count: 4,
          hit: { label: "スナップシルエット", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.7056, gauge: 1, icdGroup: "charlotte-e" },
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "フレーミング・氷点法(長押し: 250.6% + 73.1%×8 + 氷粒子5)",
      kind: "skill",
      duration: 2.23,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 1.85, element: "cryo", count: 5 }],
      hits: [
        { offset: 1.85, label: "氷点法・長押し", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.5056, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "charlotte-he-mark",
          label: "フォーカスインプレッション",
          startOffset: 3.0,
          interval: 1.5,
          count: 8,
          hit: { label: "フォーカスインプレッション", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.7308, gauge: 1, icdGroup: "charlotte-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "スチルフォト・多角的立証 (139.7% + 継続11.6%×8 + 全体回復)",
      kind: "burst",
      duration: 1.13,
      cancelDuration: { dash: 0.95, jump: 0.97 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "スチルフォト", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.3971, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "charlotte-q-dot",
          label: "カメラ継続攻撃",
          startOffset: 1.58,
          interval: 0.4,
          count: 8,
          hit: { label: "カメラ追撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0.1164, gauge: 1, icdGroup: "charlotte-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (180.9%)",
      kind: "charged",
      duration: 1.0,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      hits: [
        { offset: 0.8, label: "重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.8092, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.38,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.8972, gauge: 1, icdGroup: "charlotte-n" }],
        },
        {
          stepDuration: 0.58,
          hits: [{ offset: 0.42, label: "通常2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.7808, gauge: 1, icdGroup: "charlotte-n" }],
        },
        {
          stepDuration: 1.17,
          hits: [{ offset: 0.52, label: "通常3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.1628, gauge: 1, icdGroup: "charlotte-n" }],
        },
      ],
    },
  ],
};
