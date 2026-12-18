import type { CharacterDef } from "../../../types/sim";

export const freminet: CharacterDef = {
  id: "freminet",
  name: "フレミネ",
  enName: "Freminet",
  element: "cryo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/freminet.webp",
  energyCost: 60,
  base: {
      "hp": 12071.16,
      "atk": 254.88,
      "def": 708.46,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "serpentspine",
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
        "name": "プレッシャー·フロウ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "プレッシャー·フロウ",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.4947,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "シャドウハンターの奇襲 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.85,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "シャドウハンターの奇襲",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.7312,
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
            "multiplier": 1.6652,
            "gauge": 1,
            "icdGroup": "freminet-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
