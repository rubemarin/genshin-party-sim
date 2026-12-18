import type { CharacterDef } from "../../../types/sim";

export const amber: CharacterDef = {
  id: "amber",
  name: "アンバー",
  enName: "Amber",
  element: "pyro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/amber.webp",
  energyCost: 40,
  base: {
      "hp": 9461.18,
      "atk": 223.02,
      "def": 600.62,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: () => ({
    categoryCr: { burst: 10 }, // A1: 矢の雨の会心率+10%
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "爆弾人形 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.38,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "爆弾人形",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.2176,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "矢の雨 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "amber-c6-atk",
            "label": "アンバーC6: チーム全員攻撃力+15%",
            "target": "party",
            "startOffset": 0.5,
            "duration": 10,
            "dynamic": ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { atkPct: 15 } : {}),
          },
        ],
        "hits": [
          {
            "offset": 0.5,
            "label": "矢の雨",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 0.5054,
            "gauge": 1,
            "icdGroup": "amber-q",
            "hits": 18,
            "hitInterval": 0.1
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
            "multiplier": 0.714,
            "gauge": 1,
            "icdGroup": "amber-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
