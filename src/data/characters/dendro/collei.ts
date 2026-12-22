import type { CharacterDef } from "../../../types/sim";

/**
 * コレイ (Collei) ★4 草 / 弓
 * 公式仕様 (kqmsim collei, Lv10):
 * - E (花触葉讃): 66F(1.10s) / D54F / J53F, CD12s (272.16%×2 + 草粒子3)
 * - Q (ニャンコトレジャー): 66F(1.10s), CD15s (363.28% + 跳躍77.85%×9 + C4チーム熟知+60)
 * - C (狙い撃ち): 96F(1.60s), 223.2%
 * - N1〜N4: 24/25/43/65F
 * - C1: 待機中ER+20%
 */
export const collei: CharacterDef = {
  id: "collei",
  name: "コレイ",
  enName: "Collei",
  element: "dendro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/collei.webp",
  energyCost: 60,
  base: { hp: 9787.42, atk: 199.65, def: 600.62, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "er", goblet: "dendroDmg", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  passive: ({ slot }) => ({
    er: slot.constellation >= 1 ? 20 : 0,
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "花触葉讃 (ブーメラン272.2%×2 + 草粒子3)",
      kind: "skill",
      duration: 1.1,
      cancelDuration: { dash: 0.9, jump: 0.88 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.57, element: "dendro", count: 3 }],
      hits: [
        { offset: 0.57, label: "リーフブーメラン 往路", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.7216, gauge: 1, icdGroup: "none" },
        { offset: 2.3, label: "リーフブーメラン 復路", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.7216, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "ニャンコトレジャー (363.3% + 跳躍77.8%×9 + C4チーム熟知+60)",
      kind: "burst",
      duration: 1.1,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "collei-c4-em",
          label: "コレイC4: チーム熟知+60",
          target: "party",
          startOffset: 0.42,
          duration: 12,
          dynamic: ({ sourceSlot, targetSlot }) =>
            sourceSlot.constellation >= 4 && sourceSlot.charId !== targetSlot.charId ? { em: 60 } : {},
        },
      ],
      hits: [
        { offset: 0.42, label: "コレアンバー 爆発", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 3.6328, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "collei-q-leap",
          label: "コレアンバー 跳躍",
          startOffset: 1.13,
          interval: 0.65,
          count: 9,
          hit: { label: "コレアンバー 跳躍", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 0.7785, gauge: 1, icdGroup: "collei-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.6,
      cancelDuration: { dash: 1.43, jump: 1.43 },
      hits: [
        { offset: 1.43, label: "狙い撃ち", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.4,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.27, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8619, gauge: 0, icdGroup: "collei-n" }],
        },
        {
          stepDuration: 0.42,
          hits: [{ offset: 0.23, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8432, gauge: 0, icdGroup: "collei-n" }],
        },
        {
          stepDuration: 0.72,
          hits: [{ offset: 0.37, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0693, gauge: 0, icdGroup: "collei-n" }],
        },
        {
          stepDuration: 1.08,
          hits: [{ offset: 0.53, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3447, gauge: 0, icdGroup: "collei-n" }],
        },
      ],
    },
  ],
};
