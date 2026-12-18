import type { CharacterDef } from "../../../types/sim";

export const ganyu: CharacterDef = {
  id: "ganyu",
  name: "甘雨",
  enName: "Ganyu",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/ganyu.png",
  energyCost: 60,
  base: {
      "hp": 9796.73,
      "atk": 334.85,
      "def": 630.21,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "amosbow",
  defaultArtifactId: "unfinishedreverie",
  defaultMains: {
      "sands": "em",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ slot }) => ({
    categoryCr: { charged: 20 }, // A1: 霜華の矢(重撃)の会心率+20%
    resShred: slot.constellation >= 1 ? { cryo: 15 } : {},
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 10 : 0),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "山沢麟跡",
        "kind": "skill",
        "duration": 0.45,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "山沢麟跡",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.376,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "降衆天華",
        "kind": "burst",
        "duration": 2.03,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "ganyu-a4-cryo",
            "label": "甘雨A4: エリア内氷ダメ+20% (C4被ダメ+20%)",
            "target": "party",
            "startOffset": 0.85,
            "duration": 15,
            "dynamic": ({ sourceSlot }) => ({
              dmgBonus: { cryo: 20, ...(sourceSlot.constellation >= 4 ? { all: 20 } : {}) },
            }),
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.2649,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "ganyu-q-off",
            "label": "甘雨 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 10,
            "hit": {
              "label": "甘雨 爆発追撃",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 1.26,
              "gauge": 1,
              "icdGroup": "ganyu-qoff"
            }
          }
        ]
      },
    {
        id: "5ca",
        shortLabel: "5CA",
        name: "霜華の矢 (230%+392%) × 5発 (燃焼溶解10ヒット)",
        kind: "charged",
        duration: 10.2,
        hits: [
          // 矢(230.4%) + 霜華開花(391.7%) を 1.85s 間隔で 5発 (ICDなし毎回溶解1.5x!)
          { offset: 1.6, label: "霜華の矢・直撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none", hits: 5, hitInterval: 1.85 },
          { offset: 1.9, label: "霜華の矢・開花", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 3.917, gauge: 1, icdGroup: "none", hits: 5, hitInterval: 1.85 },
        ],
      },
    {
        id: "2ca",
        shortLabel: "2CA",
        name: "霜華の矢 (230%+392%) × 2発 (本家R2追撃)",
        kind: "charged",
        duration: 3.85,
        hits: [
          { offset: 1.6, label: "霜華の矢・直撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 1.85 },
          { offset: 1.9, label: "霜華の矢・開花", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 3.917, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 1.85 },
        ],
      },
  ],
};
