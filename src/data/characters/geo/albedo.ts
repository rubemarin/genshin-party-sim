import type { CharacterDef } from "../../../types/sim";

export const albedo: CharacterDef = {
  id: "albedo",
  name: "アルベド",
  enName: "Albedo",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/albedo.webp",
  energyCost: 40,
  base: {
      "hp": 13225.58,
      "atk": 251.14,
      "def": 876.15,
      "em": 0
    },
  ascension: {
      "geoDmg": 28.8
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
      "defPct"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "創生術·擬似陽華 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 4,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 2,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 4.5,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 7,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 9.5,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 12,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 14.5,
            "element": "geo",
            "count": 0.67
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "創生術·擬似陽華",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 2.3472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "albedo-e-off",
            "label": "アルベド 追撃",
            "startOffset": 1.5,
            "interval": 2.0,
            "count": 8,
            "hit": {
              "label": "アルベド スキル追撃",
              "category": "skill",
              "element": "geo",
              "scaleStat": "def",
              "multiplier": 2.4,
              "gauge": 1,
              "icdGroup": "albedo-off"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "誕生式·大地の潮 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "誕生式·大地の潮",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 6.6096,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "albedo-q-buff",
            "label": "アルベド Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "em": 125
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
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 0.7262,
            "gauge": 1,
            "icdGroup": "albedo-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
