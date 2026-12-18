import type { CharacterDef } from "../../../types/sim";

export const aetherhydro: CharacterDef = {
  id: "aetherhydro",
  name: "水主人公",
  enName: "Traveler (Hydro)",
  element: "hydro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetherhydro.webp",
  energyCost: 80,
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
        "name": "水紋の剣 (Lv10公式倍率)",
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
            "label": "水紋の剣",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 3.407,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "昇流統水 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "昇流統水",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.8336,
            "gauge": 1,
            "icdGroup": "aetherhydro-q",
            "hits": 4,
            "hitInterval": 0.5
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
            "icdGroup": "aetherhydro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
