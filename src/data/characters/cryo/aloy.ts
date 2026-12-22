import type { CharacterDef } from "../../../types/sim";

/**
 * アーロイ (Aloy) ★5 氷 / 弓
 * KQMsim (aloy) 準拠:
 * - E (凍てついた大地): 66F (Swap, D 49F, J 47F), CD20s, 319.68% + 小氷爆弾72%×3 + 氷粒子5 + A1味方ATK+8%(自身+16%)
 * - Q (ドーンプロフェシー): 117F (Swap, D 101F, J 100F), CD12s, 40族, 646.56%
 * - C (フルチャージ狙い撃ち): 96F (D/J 86F), 223.2% 氷
 * - N(x) (通常4段): 31/28/38/61F
 */
export const aloy: CharacterDef = {
  id: "aloy",
  name: "アーロイ",
  enName: "Aloy",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/aloy.webp",
  energyCost: 40,
  base: {
    hp: 10898.86,
    atk: 233.92,
    def: 676.33,
    em: 0,
  },
  ascension: {
    cryoDmg: 28.8,
  },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
    sands: "atkPct",
    goblet: "cryoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "凍てついた大地 (319.7% + 冷凍爆弾×3 + 氷粒子5 + A1攻撃力バフ)",
      kind: "skill",
      duration: 1.1,
      cancelDuration: { dash: 0.817, jump: 0.783 },
      cooldown: 20,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 5 }],
      buffs: [
        {
          id: "aloy-a1-atk",
          label: "アーロイA1: 攻撃力+8%(自身+16%)",
          target: "party",
          startOffset: 0.4,
          duration: 10,
          dynamic: ({ sourceSlot, targetSlot }) => ({
            atkPct: sourceSlot.charId === targetSlot.charId ? 16 : 8,
          }),
        },
      ],
      hits: [
        { offset: 0.4, label: "凍てついた大地", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 3.1968, gauge: 1, icdGroup: "none" },
        { offset: 0.9, label: "冷凍爆弾", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.72, gauge: 1, icdGroup: "aloy-e", hits: 3, hitInterval: 0.25 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "ドーンプロフェシー (646.6%)",
      kind: "burst",
      duration: 1.95,
      cancelDuration: { dash: 1.683, jump: 1.667 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.667, label: "ドーンプロフェシー", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 6.4656, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "フルチャージ狙い撃ち (223.2% 氷)",
      kind: "charged",
      duration: 1.6,
      cancelDuration: { dash: 1.433, jump: 1.433 },
      hits: [
        { offset: 1.433, label: "狙い撃ち", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.517,
      hits: [
        { offset: 0.183, label: "通常1段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.3768, gauge: 0, icdGroup: "none" },
        { offset: 0.4, label: "通常1段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4241, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.517,
          hits: [
            { offset: 0.183, label: "通常1段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.3768, gauge: 0, icdGroup: "none" },
            { offset: 0.4, label: "通常1段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4241, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.467,
          hits: [{ offset: 0.267, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7667, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.383, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9382, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.017,
          hits: [{ offset: 0.5, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1704, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ],
};
