import type { CharacterDef } from "../../../types/sim";

export const kukishinobu: CharacterDef = {
  id: "kukishinobu",
  name: "久岐忍",
  enName: "Kuki Shinobu",
  element: "electro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/kukishinobu.webp",
  energyCost: 60,
  base: {
      "hp": 12288.65,
      "atk": 212.4,
      "def": 750.77,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "flowerofparadiselost",
  defaultMains: {
      "sands": "em",
      "goblet": "em",
      "circlet": "em"
    },
  subStatPriority: ["em", "hpPct", "er"],
  passive: ({ stats }) => ({
    flatDmg: { skill: stats.em * 0.25 }, // A4: 越祓雷草の輪のダメージに熟知の25%を加算
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "越祓雷草の輪 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.83,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 4.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 7.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 10.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 13.5,
            "element": "electro",
            "count": 0.7
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "越祓雷草の輪",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.3628,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "kukishinobu-e-off",
            "label": "久岐忍 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 10,
            "hit": {
              "label": "久岐忍 スキル追撃",
              "category": "skill",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 0.454,
              "gauge": 1,
              "icdGroup": "kukishinobu-off"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "御詠鳴神刈山祭 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.03,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "御詠鳴神刈山祭",
            "category": "burst",
            "element": "electro",
            "scaleStat": "hp",
            "multiplier": 0.0649,
            "gauge": 1,
            "icdGroup": "kuki-q",
            "hits": 7,
            "hitInterval": 0.25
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
            "multiplier": 0.9639,
            "gauge": 1,
            "icdGroup": "kukishinobu-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
