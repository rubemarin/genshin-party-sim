import type { CharacterDef } from "../../../types/sim";

export const sethos: CharacterDef = {
  id: "sethos",
  name: "セトス",
  enName: "Sethos",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/sethos.webp",
  energyCost: 60,
  base: {
      "hp": 9787.42,
      "atk": 227.26,
      "def": 559.67,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "favoniuswarbow",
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
        "name": "古儀·鳴砂牽雷 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.5,
        "cooldown": 8,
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
            "label": "古儀·鳴砂牽雷",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.0808,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "秘儀·瞑光貫影 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.83,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "秘儀·瞑光貫影",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 5.2,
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
            "multiplier": 1.04,
            "gauge": 1,
            "icdGroup": "sethos-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
