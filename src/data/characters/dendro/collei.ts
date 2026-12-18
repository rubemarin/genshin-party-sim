import type { CharacterDef } from "../../../types/sim";

export const collei: CharacterDef = {
  id: "collei",
  name: "コレイ",
  enName: "Collei",
  element: "dendro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/collei.webp",
  energyCost: 60,
  base: {
      "hp": 9787.42,
      "atk": 199.65,
      "def": 600.62,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniuswarbow",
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
        "name": "花触葉讃 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.1,
        "cooldown": 12,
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
            "label": "花触葉讃",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.7216,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "ニャンコトレジャー (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.1,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "ニャンコトレジャー",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.6328,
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
            "multiplier": 0.8619,
            "gauge": 1,
            "icdGroup": "collei-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
