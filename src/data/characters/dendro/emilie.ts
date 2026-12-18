import type { CharacterDef } from "../../../types/sim";

export const emilie: CharacterDef = {
  id: "emilie",
  name: "エミリエ",
  enName: "Emilie",
  element: "dendro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/emilie.png",
  energyCost: 50,
  base: {
      "hp": 13568.47,
      "atk": 334.85,
      "def": 730.13,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "lumidouceelegy",
  defaultArtifactId: "unfinishedreverie",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  passive: ({ stats, slot }) => ({
      dmgBonus: {
        all: Math.min(36, (stats.atk / 1000) * 15), // A4: 燃焼敵へ最大+36%
        skill: slot.constellation >= 1 ? 20 : 0, // C1: スキル&清露ダメ+20%
      },
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "ルミドゥースの瓶 Lv2 (2連×11 + A1清露600%×4 + 草粒子5)",
        kind: "skill",
        duration: 0.6,
        cooldown: 14,
        cdGroup: "skill",
        particles: [
          { offset: 2.0, element: "dendro", count: 1 },
          { offset: 5.0, element: "dendro", count: 1 },
          { offset: 8.0, element: "dendro", count: 1 },
          { offset: 11.0, element: "dendro", count: 1 },
          { offset: 14.0, element: "dendro", count: 1 },
        ],
        hits: [
          { offset: 0.35, label: "瓶設置", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 0.85, gauge: 1, icdGroup: "none" },
        ],
        buffs: [
          {
            id: "emilie-c2-shred",
            label: "エミリエC2: 敵草耐性-30%",
            target: "party",
            startOffset: 0.35,
            duration: 18,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 2 ? { resShred: { dendro: 30 } } : {},
          },
        ],
        offFields: [
          {
            id: "emilie-lv2",
            label: "ルミドゥースLv2",
            startOffset: 1.8,
            interval: 1.5,
            count: 11,
            hit: { label: "清露の香×2", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 3.02, gauge: 1, icdGroup: "emilie-e" },
          },
          {
            id: "emilie-a1",
            label: "A1 浸漬清露 (600%)",
            startOffset: 3.8,
            interval: 3.4,
            count: 4,
            hit: { label: "浸漬清露 (A1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 6.0, gauge: 0, icdGroup: "none" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "香りの演出 (Lv3 391%×4発 + Lv2瓶自動再召喚 + A1清露×4 + 草粒子5)",
        kind: "burst",
        duration: 1.75,
        cooldown: 13.5,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 4.5, element: "dendro", count: 1 },
          { offset: 7.5, element: "dendro", count: 1 },
          { offset: 10.5, element: "dendro", count: 1 },
          { offset: 13.5, element: "dendro", count: 1 },
          { offset: 16.5, element: "dendro", count: 1 },
        ],
        hits: [
          { offset: 1.2, label: "ルミドゥースLv3", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 3.91, gauge: 1, icdGroup: "emilie-q", hits: 4, hitInterval: 0.7 },
        ],
        buffs: [
          {
            id: "emilie-c2-shred",
            label: "エミリエC2: 敵草耐性-30%",
            target: "party",
            startOffset: 1.2,
            duration: 18,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 2 ? { resShred: { dendro: 30 } } : {},
          },
        ],
        offFields: [
          {
            id: "emilie-lv2",
            label: "ルミドゥースLv2 (Q引継)",
            startOffset: 4.2,
            interval: 1.5,
            count: 11,
            hit: { label: "清露の香×2", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 3.02, gauge: 1, icdGroup: "emilie-e" },
          },
          {
            id: "emilie-a1",
            label: "A1 浸漬清露 (600%)",
            startOffset: 5.2,
            interval: 3.4,
            count: 4,
            hit: { label: "浸漬清露 (A1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 6.0, gauge: 0, icdGroup: "none" },
          },
        ],
      },
  ],
};
