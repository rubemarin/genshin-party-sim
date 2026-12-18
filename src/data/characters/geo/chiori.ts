import type { CharacterDef } from "../../../types/sim";

export const chiori: CharacterDef = {
  id: "chiori",
  name: "千織",
  enName: "Chiori",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/chiori.webp",
  energyCost: 50,
  base: {
      "hp": 11437.68,
      "atk": 322.89,
      "def": 953.01,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
      "sands": "defPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "defPct",
      "atkPct"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "羽袖一触 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 3.5,
            "element": "geo",
            "count": 1.2
          },
          {
            "offset": 7,
            "element": "geo",
            "count": 1.2
          },
          {
            "offset": 10.5,
            "element": "geo",
            "count": 1.2
          },
          {
            "offset": 14,
            "element": "geo",
            "count": 1.2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "羽袖一触",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.4774,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "chiori-e-off",
            "label": "千織 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 10,
            "hit": {
              "label": "千織 スキル追撃",
              "category": "skill",
              "element": "geo",
              "scaleStat": "def",
              "multiplier": 2.1,
              "gauge": 1,
              "icdGroup": "chiori-off"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "二刀の型·比翼 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.65,
        "cooldown": 13.5,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "二刀の型·比翼",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 4.6138,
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
            "scaleStat": "def",
            "multiplier": 0.9767,
            "gauge": 1,
            "icdGroup": "chiori-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
