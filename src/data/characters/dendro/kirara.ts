import type { CharacterDef } from "../../../types/sim";

export const kirara: CharacterDef = {
  id: "kirara",
  name: "綺良々",
  enName: "Kirara",
  element: "dendro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/kirara.webp",
  energyCost: 60,
  base: {
      "hp": 12179.9,
      "atk": 223.02,
      "def": 546.02,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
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
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "にゃんにゃん町飛脚 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.55,
        "cooldown": 8,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "にゃんにゃん町飛脚",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.872,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "秘法·サプライズ特別配送 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.95,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "秘法·サプライズ特別配送",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 10.2643,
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
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 0.9469,
            "gauge": 1,
            "icdGroup": "kirara-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
