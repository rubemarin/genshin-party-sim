import type { CharacterDef } from "../../../types/sim";

export const kaeya: CharacterDef = {
  id: "kaeya",
  name: "ガイア",
  enName: "Kaeya",
  element: "cryo",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/kaeya.webp",
  energyCost: 60,
  base: {
      "hp": 11636.16,
      "atk": 223.02,
      "def": 791.72,
      "em": 0
    },
  ascension: {
      "er": 26.67
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 6 ? 15 : 0), // C6: 爆発発動時エネルギー+15回復
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "霜の襲撃 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 2.67
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "霜の襲撃",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.4416,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "凛冽なる輪舞 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.28,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "凛冽なる輪舞 初撃",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.3968,
            "gauge": 2,
            "icdGroup": "kaeya-q"
          }
        ],
        "offFields": [
          {
            "id": "kaeya-q-icicles",
            "label": "氷柱回転",
            "startOffset": 1.4,
            "interval": 0.7,
            "count": 12,
            "hit": {
              "label": "凛冽なる輪舞 氷柱",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 1.3968,
              "gauge": 1,
              "icdGroup": "kaeya-q"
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
            "multiplier": 1.0625,
            "gauge": 1,
            "icdGroup": "kaeya-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
