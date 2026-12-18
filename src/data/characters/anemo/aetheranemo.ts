import type { CharacterDef } from "../../../types/sim";

export const aetheranemo: CharacterDef = {
  id: "aetheranemo",
  name: "風主人公",
  enName: "Traveler (Anemo)",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetheranemo.webp",
  energyCost: 60,
  base: {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniussword",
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
        "name": "旋風の剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "旋風の剣",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.216,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "激風の息 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "激風の息",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.4544,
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
            "multiplier": 0.8789,
            "gauge": 1,
            "icdGroup": "aetheranemo-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
