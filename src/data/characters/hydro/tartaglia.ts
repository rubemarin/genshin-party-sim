import type { CharacterDef } from "../../../types/sim";

export const tartaglia: CharacterDef = {
  id: "tartaglia",
  name: "タルタリヤ",
  enName: "Tartaglia",
  element: "hydro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/tartaglia.webp",
  energyCost: 60,
  base: {
      "hp": 13103.12,
      "atk": 301.36,
      "def": 814.67,
      "em": 0
    },
  ascension: {
      "hydroDmg": 28.8
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "atk_2_2",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "魔王の武装·荒波 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "魔王の武装·荒波",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.296,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "極悪技·尽滅閃 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "flatEnergy": [{ "offset": 0.5, "amount": 20, "target": "self" }],
        "hits": [
          {
            "offset": 0.85,
            "label": "極悪技·尽滅閃",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 8.352,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "双剣連撃",
            "category": "normal",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.816,
            "gauge": 1,
            "icdGroup": "tartaglia-n",
            "hits": 12,
            "hitInterval": 0.52
          },
          {
            "offset": 1.5,
            "label": "断流・斬",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.0836,
            "gauge": 1,
            "icdGroup": "none",
            "hits": 4,
            "hitInterval": 1.5
          }
        ]
      },
  ],
};
