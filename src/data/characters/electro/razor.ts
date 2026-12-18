import type { CharacterDef } from "../../../types/sim";

export const razor: CharacterDef = {
  id: "razor",
  name: "レザー",
  enName: "Razor",
  element: "electro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/razor.webp",
  energyCost: 80,
  base: {
      "hp": 11962.41,
      "atk": 233.64,
      "def": 750.77,
      "em": 0
    },
  ascension: {
      "physicalDmg": 30
    },
  defaultWeaponId: "serpentspine",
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
        "name": "鋭い爪と蒼雷 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.25,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "鋭い爪と蒼雷",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.5856,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "雷牙 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.05,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "雷牙",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.88,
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
            "multiplier": 1.7113,
            "gauge": 1,
            "icdGroup": "razor-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
