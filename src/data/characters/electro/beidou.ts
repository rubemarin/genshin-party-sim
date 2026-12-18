import type { CharacterDef } from "../../../types/sim";

export const beidou: CharacterDef = {
  id: "beidou",
  name: "北斗",
  enName: "Beidou",
  element: "electro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/beidou.webp",
  energyCost: 80,
  base: {
      "hp": 13049.9,
      "atk": 225.14,
      "def": 648.4,
      "em": 0
    },
  ascension: {
      "electroDmg": 24
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "er",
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
        "name": "浪追い (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 7.5,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "浪追い",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.1888,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "雷斫り (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.77,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "beidou-c6-shred",
            "label": "北斗C6: 爆発中敵の雷耐性-15%",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "dynamic": ({ sourceSlot }) =>
              sourceSlot.constellation >= 6 ? { resShred: { electro: 15 } } : {},
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "雷斫り",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.1888,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "beidou-q-off",
            "label": "北斗 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 12,
            "requiresNormalAttack": true,
            "hit": {
              "label": "北斗 爆発追撃",
              "category": "burst",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 2.04,
              "gauge": 1,
              "icdGroup": "beidou-qoff"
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
            "multiplier": 1.4059,
            "gauge": 1,
            "icdGroup": "beidou-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
