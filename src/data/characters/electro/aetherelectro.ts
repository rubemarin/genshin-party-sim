import type { CharacterDef } from "../../../types/sim";

export const aetherelectro: CharacterDef = {
  id: "aetherelectro",
  name: "雷主人公",
  enName: "Traveler (Electro)",
  element: "electro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetherelectro.webp",
  energyCost: 80,
  base: {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniussword",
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
        "name": "雷影剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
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
            "label": "雷影剣",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.416,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "電光雷轟 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "flatEnergy": [{ "offset": 2.0, "amount": 12, "target": "party" }],
        "hits": [
          {
            "offset": 0.85,
            "label": "電光雷轟",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.0592,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "aetherelectro-q-off",
            "label": "威光の雷",
            "startOffset": 1.5,
            "interval": 0.8,
            "count": 12,
            "requiresNormalAttack": true,
            "hit": {
              "label": "威光の雷",
              "category": "burst",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 0.5897,
              "gauge": 1,
              "icdGroup": "aetherelectro-q"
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
            "multiplier": 0.8789,
            "gauge": 1,
            "icdGroup": "aetherelectro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
