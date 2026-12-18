import type { CharacterDef } from "../../../types/sim";

export const keqing: CharacterDef = {
  id: "keqing",
  name: "刻晴",
  enName: "Keqing",
  element: "electro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/keqing.webp",
  energyCost: 40,
  base: {
      "hp": 13103.12,
      "atk": 322.89,
      "def": 799.3,
      "em": 0
    },
  ascension: {
      "cd": 38.4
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
        "name": "星辰帰位 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.47,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "星辰帰位",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.9072,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "天街巡遊 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2.03,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "keqing-a4",
            "label": "刻晴A4: 会心率+15% / 元チャ+15%",
            "target": "self",
            "startOffset": 0.4,
            "duration": 8,
            "stats": { "cr": 15, "er": 15 },
          },
        ],
        "hits": [
          { "offset": 0.45, "label": "天街巡遊 初撃", "category": "burst", "element": "electro", "scaleStat": "atk", "multiplier": 1.584, "gauge": 1, "icdGroup": "keqing-q" },
          { "offset": 0.75, "label": "天街巡遊 連斬", "category": "burst", "element": "electro", "scaleStat": "atk", "multiplier": 0.432, "gauge": 1, "icdGroup": "keqing-q", "hits": 8, "hitInterval": 0.12 },
          { "offset": 1.85, "label": "天街巡遊 最終撃", "category": "burst", "element": "electro", "scaleStat": "atk", "multiplier": 3.3984, "gauge": 1, "icdGroup": "none" },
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
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.8109,
            "gauge": 1,
            "icdGroup": "keqing-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
