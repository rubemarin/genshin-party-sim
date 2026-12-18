import type { CharacterDef } from "../../../types/sim";

export const linnea: CharacterDef = {
  id: "linnea",
  name: "リンネア",
  enName: "Linnea",
  element: "geo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/linnea.webp",
  energyCost: 60,
  base: {
      "hp": 9894.7,
      "atk": 143.51,
      "def": 906.89,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "goldenfrostboundoath",
  defaultArtifactId: "aubadeofmorningstarandmoon",
  defaultMains: { sands: "defPct", goblet: "defPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "defPct", "er"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "ルミ召喚 (岩耐性-30% + 基礎+14% + 月結晶ミリオン720%DEF×3 + 岩粒子4)",
        kind: "skill",
        duration: 0.65,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "geo", count: 4 }],
        buffs: [
          {
            id: "linnea-a1-a4",
            label: "リンネア: 岩耐性-30% & 熟知配布 & 月結晶基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              resShred: { geo: 30 },
              em: Math.round(sourceStats.def * 0.05),
              stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "ルミ強打", category: "skill", element: "geo", scaleStat: "def", multiplier: 1.728, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "linnea-lumi-lcr",
            label: "ルミ・ミリオン (月結晶)",
            startOffset: 2.2,
            interval: 4.0,
            count: 4,
            hit: { label: "ルミ・ミリオン (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 3.6, gauge: 1, icdGroup: "none", lunarType: "crystallize" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (全体回復 & 防御参照支援)",
        kind: "burst",
        duration: 1.8,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.8, label: "リンネア Q", category: "burst", element: "geo", scaleStat: "def", multiplier: 2.88, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
