import type { CharacterDef } from "../../../types/sim";

export const jahoda: CharacterDef = {
  id: "jahoda",
  name: "ヤフォダ",
  enName: "Jahoda",
  element: "anemo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/jahoda.webp",
  energyCost: 70,
  base: {
      "hp": 9646.05,
      "atk": 223.02,
      "def": 580.14,
      "em": 0
    },
  ascension: {
      "heal": 18.46
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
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
        "name": "奇策・財宝分配法 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "奇策・財宝分配法",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.862,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "秘器・狩人の七つ道具 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.6,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "秘器・狩人の七つ道具",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 3.7296,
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
            "multiplier": 0.8238,
            "gauge": 1,
            "icdGroup": "jahoda-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
