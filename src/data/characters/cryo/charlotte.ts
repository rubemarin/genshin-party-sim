import type { CharacterDef } from "../../../types/sim";

export const charlotte: CharacterDef = {
  id: "charlotte",
  name: "シャルロット",
  enName: "Charlotte",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/charlotte.webp",
  energyCost: 80,
  base: {
      "hp": 10766.17,
      "atk": 173.1,
      "def": 546.02,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "thewidsith",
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
        "name": "フレーミング·氷点法 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "フレーミング·氷点法",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.2096,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "スチルフォト·多角的立証 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.13,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "スチルフォト·多角的立証",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.3971,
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
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.8972,
            "gauge": 1,
            "icdGroup": "charlotte-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
