import type { CharacterDef } from "../../../types/sim";

export const shikanoinheizou: CharacterDef = {
  id: "shikanoinheizou",
  name: "鹿野院平蔵",
  enName: "Shikanoin Heizou",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/shikanoinheizou.webp",
  energyCost: 40,
  base: {
      "hp": 10657.42,
      "atk": 225.14,
      "def": 683.89,
      "em": 0
    },
  ascension: {
      "anemoDmg": 24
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
        "name": "戮心拳 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "戮心拳",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.0954,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "廻風蹴 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.15,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "廻風蹴",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 5.6644,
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
            "multiplier": 0.6745,
            "gauge": 1,
            "icdGroup": "shikanoinheizou-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
