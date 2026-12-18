import type { CharacterDef } from "../../../types/sim";

export const aloy: CharacterDef = {
  id: "aloy",
  name: "アーロイ",
  enName: "Aloy",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/aloy.webp",
  energyCost: 40,
  base: {
      "hp": 10898.86,
      "atk": 233.92,
      "def": 676.33,
      "em": 0
    },
  ascension: {
      "cryoDmg": 28.8
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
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
        "name": "凍てついた大地 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.1,
        "cooldown": 20,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "凍てついた大地",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.1968,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "ドーンプロフェシー (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.95,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "ドーンプロフェシー",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 6.4656,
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
            "multiplier": 0.3768,
            "gauge": 1,
            "icdGroup": "aloy-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
