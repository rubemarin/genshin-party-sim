import type { CharacterDef } from "../../../types/sim";

export const chongyun: CharacterDef = {
  id: "chongyun",
  name: "重雲",
  enName: "Chongyun",
  element: "cryo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/chongyun.webp",
  energyCost: 40,
  base: {
      "hp": 10983.66,
      "atk": 223.02,
      "def": 648.4,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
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
        "name": "霊刃·重華積霜 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "霊刃·重華積霜",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.0967,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "霊刃·雲開星落 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.32,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "霊刃·雲開星落",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.5632,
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
            "multiplier": 1.3838,
            "gauge": 1,
            "icdGroup": "chongyun-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
