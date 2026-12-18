import type { CharacterDef } from "../../../types/sim";

export const sayu: CharacterDef = {
  id: "sayu",
  name: "早柚",
  enName: "Sayu",
  element: "anemo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/sayu.webp",
  energyCost: 80,
  base: {
      "hp": 11853.66,
      "atk": 244.26,
      "def": 744.63,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "serpentspine",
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
        "name": "嗚呼流·風隠急進 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "嗚呼流·風隠急進",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.648,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "嗚呼流·影貉繚乱 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.07,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "嗚呼流·影貉繚乱",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.1024,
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
            "multiplier": 1.428,
            "gauge": 1,
            "icdGroup": "sayu-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
