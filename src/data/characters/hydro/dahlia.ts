import type { CharacterDef } from "../../../types/sim";

export const dahlia: CharacterDef = {
  id: "dahlia",
  name: "ダリア",
  enName: "Dahlia",
  element: "hydro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/dahlia.webp",
  energyCost: 60,
  base: {
      "hp": 12506.15,
      "atk": 189.03,
      "def": 559.67,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "hydroDmg",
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
        "name": "受洗の礼典 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 9,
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
            "label": "受洗の礼典",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 4.1904,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "純光の祈り (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.87,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "純光の祈り",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 7.3152,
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
            "multiplier": 0.8608,
            "gauge": 1,
            "icdGroup": "dahlia-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
