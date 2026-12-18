import type { CharacterDef } from "../../../types/sim";

export const ororon: CharacterDef = {
  id: "ororon",
  name: "オロルン",
  enName: "Ororon",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/ororon.webp",
  energyCost: 60,
  base: {
      "hp": 9243.68,
      "atk": 244.26,
      "def": 586.97,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "electroDmg",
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
        "name": "冥色のタイトロープ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.48,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "冥色のタイトロープ",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.5568,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "ororon-e-off",
            "label": "オロルン 顕象超感覚",
            "startOffset": 1.5,
            "interval": 1.8,
            "count": 7,
            "hit": {
              "label": "顕象超感覚 (A1)",
              "category": "skill",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 1.6,
              "gauge": 1,
              "icdGroup": "ororon-off"
            }
          }
        ],
        "buffs": [
          {
            "id": "ororon-c6-atk",
            "label": "オロルンC6: 出場キャラ攻撃力+30%",
            "target": "active",
            "startOffset": 1.5,
            "duration": 15,
            "dynamic": ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { atkPct: 30 } : {}),
          },
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "闇声の残響 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.02,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "闇声の残響",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.1389,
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
            "multiplier": 1.0011,
            "gauge": 1,
            "icdGroup": "ororon-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
