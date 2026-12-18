import type { CharacterDef } from "../../../types/sim";

export const ningguang: CharacterDef = {
  id: "ningguang",
  name: "凝光",
  enName: "Ningguang",
  element: "geo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/ningguang.webp",
  energyCost: 40,
  base: {
      "hp": 9787.42,
      "atk": 212.4,
      "def": 573.32,
      "em": 0
    },
  ascension: {
      "geoDmg": 24
    },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "geoDmg",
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
        "name": "璇璣屏 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 3.33
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "璇璣屏",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 4.1472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "天権崩玉 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.63,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "天権崩玉",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.5653,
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
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 0.504,
            "gauge": 1,
            "icdGroup": "ningguang-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
