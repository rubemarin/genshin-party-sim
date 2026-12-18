import type { CharacterDef } from "../../../types/sim";

export const kaveh: CharacterDef = {
  id: "kaveh",
  name: "カーヴェ",
  enName: "Kaveh",
  element: "dendro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/kaveh.webp",
  energyCost: 80,
  base: {
      "hp": 11962.41,
      "atk": 233.64,
      "def": 750.77,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "dendroDmg",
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
        "name": "精緻なる絵図 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "精緻なる絵図",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.672,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "ムカルナスの描像 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.7,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "ムカルナスの描像",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.88,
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
            "multiplier": 1.506,
            "gauge": 1,
            "icdGroup": "kaveh-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
