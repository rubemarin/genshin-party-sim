import type { CharacterDef } from "../../../types/sim";

export const lanyan: CharacterDef = {
  id: "lanyan",
  name: "藍硯",
  enName: "Lan Yan",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/lanyan.webp",
  energyCost: 60,
  base: {
      "hp": 9243.68,
      "atk": 250.63,
      "def": 580.14,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "atkPct"
    },
  subStatPriority: ["atkPct", "er", "em"],
  passive: ({ stats }) => ({
    flatDmg: { skill: stats.em * 3.09, burst: stats.em * 7.74 }, // A4: Eに309%EM、Qに774%EM実数加算
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "鳳跡随翦舞 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "鳳跡随翦舞",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.7326,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "月踏む鶴弦 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.25,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "lanyan-c4-em",
            "label": "藍硯C4: 爆発後チーム熟知+60",
            "target": "party",
            "startOffset": 0.5,
            "duration": 12,
            "dynamic": ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { em: 60 } : {}),
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "月踏む鶴弦",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.3392,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "n3c",
        "shortLabel": "N3C",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 2.2,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.7459,
            "gauge": 1,
            "icdGroup": "lanyan-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
