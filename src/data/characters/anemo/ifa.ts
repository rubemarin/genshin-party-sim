import type { CharacterDef } from "../../../types/sim";

export const ifa: CharacterDef = {
  id: "ifa",
  name: "イファ",
  enName: "Ifa",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/ifa.webp",
  energyCost: 60,
  base: {
      "hp": 10081.05,
      "atk": 178.41,
      "def": 605.4,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "anemoDmg",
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
        "name": "天翔ける守護 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 7.5,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "天翔ける守護",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.4005,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "複合鎮静フィールド (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "複合鎮静フィールド",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 9.1526,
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
            "multiplier": 0.9649,
            "gauge": 1,
            "icdGroup": "ifa-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
