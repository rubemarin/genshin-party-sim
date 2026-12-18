import type { CharacterDef } from "../../../types/sim";

export const qiqi: CharacterDef = {
  id: "qiqi",
  name: "七七",
  enName: "Qiqi",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/qiqi.webp",
  energyCost: 80,
  base: {
      "hp": 12368.37,
      "atk": 287.01,
      "def": 922.27,
      "em": 0
    },
  ascension: {
      "heal": 22.15
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: {
      "sands": "er",
      "goblet": "atkPct",
      "circlet": "atkPct"
    },
  subStatPriority: [
      "er",
      "atkPct",
      "cr"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "仙法·寒病鬼差 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.95,
        "cooldown": 30,
        "cdGroup": "skill",
        "particles": [],
        "hits": [
          {
            "offset": 0.35,
            "label": "仙法·寒病鬼差",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.728,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "qiqi-e-off",
            "label": "七七 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 5,
            "hit": {
              "label": "七七 スキル追撃",
              "category": "skill",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 0.7,
              "gauge": 1,
              "icdGroup": "qiqi-off"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "仙法·救苦度厄 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.87,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "仙法·救苦度厄",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.1264,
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
            "multiplier": 0.7463,
            "gauge": 1,
            "icdGroup": "qiqi-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
