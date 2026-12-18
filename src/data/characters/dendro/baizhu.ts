import type { CharacterDef } from "../../../types/sim";

export const baizhu: CharacterDef = {
  id: "baizhu",
  name: "白朮",
  enName: "Baizhu",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/baizhu.webp",
  energyCost: 80,
  base: {
      "hp": 13348.04,
      "atk": 192.54,
      "def": 499.56,
      "em": 0
    },
  ascension: {
      "hpPct": 28.8
    },
  defaultWeaponId: "prototypeamber",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
  subStatPriority: [
      "hpPct",
      "er"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "太素診要 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.47,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "太素診要",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.4256,
            "gauge": 1,
            "icdGroup": "baizhu-e",
            "hits": 3,
            "hitInterval": 0.45
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "癒気全形論 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.7,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [],
        "offFields": [
          {
            "id": "baizhu-q-vein",
            "label": "霊気脈",
            "startOffset": 2.5,
            "interval": 2.5,
            "count": 5,
            "hit": {
              "label": "霊気脈",
              "category": "burst",
              "element": "dendro",
              "scaleStat": "atk",
              "multiplier": 1.7472,
              "gauge": 1,
              "icdGroup": "none"
            }
          }
        ],
        "buffs": [
          {
            "id": "baizhu-q-buff",
            "label": "白朮A4: HP連動 草反応ダメバフ (激化最大+40% / 開花系最大+100%)",
            "target": "active",
            "startOffset": 0.5,
            "duration": 16,
            "dynamic": ({ sourceStats }) => {
              const hpK = Math.min(50, sourceStats.hp / 1000);
              return {
                reactionDmgBonus: {
                  aggravate: hpK * 0.8,
                  spread: hpK * 0.8,
                  bloom: hpK * 2.0,
                  hyperbloom: hpK * 2.0,
                  burgeon: hpK * 2.0,
                  burning: hpK * 2.0,
                },
              };
            },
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
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 0.6727,
            "gauge": 1,
            "icdGroup": "baizhu-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
