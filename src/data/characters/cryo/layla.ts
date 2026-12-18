import type { CharacterDef } from "../../../types/sim";

export const layla: CharacterDef = {
  id: "layla",
  name: "レイラ",
  enName: "Layla",
  element: "cryo",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/layla.webp",
  energyCost: 40,
  base: {
      "hp": 11092.41,
      "atk": 216.65,
      "def": 655.22,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "cr", "cd", "er"],
  passive: ({ stats }) => ({
    flatDmg: { skill: stats.hp * 0.015 }, // A4: 飛星ダメージにレイラHP上限の1.5%を加算
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "垂裳凛然の夜 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 12,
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
            "label": "垂裳凛然の夜",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.2304,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "layla-stars",
            "label": "飛星",
            "startOffset": 3.0,
            "interval": 1.2,
            "count": 8,
            "hit": {
              "label": "飛星",
              "category": "skill",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 0.265,
              "gauge": 1,
              "icdGroup": "layla-e"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "星流揺籠の夢 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.08,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [],
        "offFields": [
          {
            "id": "layla-q-bolts",
            "label": "星光弾",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 8,
            "hit": {
              "label": "星光弾 (HP8.35%)",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "hp",
              "multiplier": 0.0835,
              "gauge": 1,
              "icdGroup": "layla-q"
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
            "multiplier": 1.0124,
            "gauge": 1,
            "icdGroup": "layla-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
