import type { CharacterDef } from "../../../types/sim";

export const kachina: CharacterDef = {
  id: "kachina",
  name: "カチーナ",
  enName: "Kachina",
  element: "geo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/kachina.webp",
  energyCost: 70,
  base: {
      "hp": 11799.28,
      "atk": 216.65,
      "def": 792.41,
      "em": 0
    },
  ascension: {
      "geoDmg": 24
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "geoDmg",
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
        "name": "いけ、ぐるぐるコマちゃん！ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "いけ、ぐるぐるコマちゃん！",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.5797,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "さあ、本気出すよ！ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "さあ、本気出すよ！",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 6.9264,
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
            "multiplier": 0.9765,
            "gauge": 1,
            "icdGroup": "kachina-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
