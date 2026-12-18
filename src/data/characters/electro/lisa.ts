import type { CharacterDef } from "../../../types/sim";

export const lisa: CharacterDef = {
  id: "lisa",
  name: "リサ",
  enName: "Lisa",
  element: "electro",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/lisa.webp",
  energyCost: 80,
  base: {
      "hp": 9569.93,
      "atk": 231.51,
      "def": 573.32,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "蒼雷 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.33,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "蒼雷",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.44,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "薔薇の雷光 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "lisa-a4-def",
            "label": "リサA4: 敵防御力-15%",
            "target": "party",
            "startOffset": 0.85,
            "duration": 15,
            "stats": { "defShred": 15 },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "薔薇の雷光 初撃",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.6581,
            "gauge": 1,
            "icdGroup": "lisa-q"
          }
        ],
        "offFields": [
          {
            "id": "lisa-q-off",
            "label": "薔薇の雷光 放電",
            "startOffset": 1.35,
            "interval": 0.5,
            "count": 28,
            "hit": {
              "label": "薔薇の雷光 放電",
              "category": "burst",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 0.6581,
              "gauge": 1,
              "icdGroup": "lisa-q"
            }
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
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.7128,
            "gauge": 1,
            "icdGroup": "lisa-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
