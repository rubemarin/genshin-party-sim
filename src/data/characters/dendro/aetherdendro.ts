import type { CharacterDef } from "../../../types/sim";

export const aetherdendro: CharacterDef = {
  id: "aetherdendro",
  name: "草主人公",
  enName: "Traveler (Dendro)",
  element: "dendro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetherdendro.webp",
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
        "name": "草縁剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "草縁剣",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 4.1472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "臥草若化 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "aetherdendro-a1-c6",
            "label": "草主人公 A1熟知+60 & C6草ダメ+12%",
            "target": "active",
            "startOffset": 0.85,
            "duration": 15,
            "dynamic": ({ sourceSlot }) => ({
              em: 60,
              ...(sourceSlot.constellation >= 6 ? { dmgBonus: { dendro: 12 } } : {}),
            }),
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "臥草若化",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.4429,
            "gauge": 1,
            "icdGroup": "aetherdendro-q"
          }
        ],
        "offFields": [
          {
            "id": "aetherdendro-q-lotus",
            "label": "草蓮灯",
            "startOffset": 2.0,
            "interval": 1.5,
            "count": 9,
            "hit": {
              "label": "草蓮灯 攻撃",
              "category": "burst",
              "element": "dendro",
              "scaleStat": "atk",
              "multiplier": 1.4429,
              "gauge": 1,
              "icdGroup": "aetherdendro-q"
            }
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
            "icdGroup": "aetherdendro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
