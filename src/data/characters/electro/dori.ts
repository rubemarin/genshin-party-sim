import type { CharacterDef } from "../../../types/sim";

export const dori: CharacterDef = {
  id: "dori",
  name: "ドリー",
  enName: "Dori",
  element: "electro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/dori.webp",
  energyCost: 80,
  base: {
      "hp": 12397.4,
      "atk": 223.02,
      "def": 723.47,
      "em": 0
    },
  ascension: {
      "hpPct": 24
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
        "name": "ジンニーランプ·トラブルシューター (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.72,
        "cooldown": 9,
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
            "label": "ジンニーランプ·トラブルシューター",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.651,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "アルカサルザライの極上サービス (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "flatEnergy": [{ "offset": 2.0, "amount": 15, "target": "party" }],
        "hits": [
          {
            "offset": 0.85,
            "label": "アルカサルザライの極上サービス",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.2859,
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
            "multiplier": 1.7833,
            "gauge": 1,
            "icdGroup": "dori-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
