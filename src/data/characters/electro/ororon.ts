import type { CharacterDef } from "../../../types/sim";

/**
 * オロルン (Ororon) ★4 雷 / 弓
 * 公式仕様 (kqmsim ororon, Lv10):
 * - E (冥色のタイトロープ): 29F(0.48s), CD15s (355.68%, 雷粒子3 + A1顕象超感覚160%×7 + C6 ATK+30%)
 * - Q (闇声の残響): 61F(1.02s) / D59F, CD15s (313.89% + 音波59.76%×9)
 * - C (狙い撃ち): 85F(1.42s), 223.2%
 * - N1〜N3: 24/27/61F
 */
export const ororon: CharacterDef = {
  id: "ororon",
  name: "オロルン",
  enName: "Ororon",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/ororon.webp",
  energyCost: 60,
  base: { hp: 9243.68, atk: 244.26, def: 586.97, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 4 ? 8 : 0),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "冥色のタイトロープ (355.7% + A1顕象超感覚×7 + C6攻撃+30% + 雷粒子3)",
      kind: "skill",
      duration: 0.48,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.52, element: "electro", count: 3 }],
      hits: [
        { offset: 0.52, label: "冥色のタイトロープ", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.5568, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "ororon-e-off",
          label: "顕象超感覚 (A1)",
          startOffset: 1.5,
          interval: 1.8,
          count: 7,
          hit: { label: "顕象超感覚 (A1)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.6, gauge: 1, icdGroup: "ororon-off" },
        },
      ],
      buffs: [
        {
          id: "ororon-c6-atk",
          label: "オロルンC6: 出場キャラ攻撃力+30%",
          target: "active",
          startOffset: 1.5,
          duration: 15,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { atkPct: 30 } : {}),
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "闇声の残響 (313.9% + 音波59.8%×9)",
      kind: "burst",
      duration: 1.02,
      cancelDuration: { dash: 0.98 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.6, label: "闇声の残響", category: "burst", element: "electro", scaleStat: "atk", multiplier: 3.1389, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "ororon-q-wave",
          label: "音波衝突",
          startOffset: 1.6,
          interval: 0.9,
          count: 9,
          hit: { label: "音波衝突", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.5976, gauge: 1, icdGroup: "ororon-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.42,
      hits: [
        { offset: 1.4, label: "狙い撃ち", category: "charged", element: "electro", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.4,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0011, gauge: 0, icdGroup: "ororon-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.17, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8772, gauge: 0, icdGroup: "ororon-n" }],
        },
        {
          stepDuration: 1.02,
          hits: [{ offset: 0.33, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3802, gauge: 0, icdGroup: "ororon-n" }],
        },
      ],
    },
  ],
};
