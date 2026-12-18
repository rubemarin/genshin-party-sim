import type { CharacterDef } from "../../../types/sim";

export const diona: CharacterDef = {
  id: "diona",
  name: "ディオナ",
  enName: "Diona",
  element: "cryo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/diona.webp",
  energyCost: 80,
  base: {
      "hp": 9569.93,
      "atk": 212.4,
      "def": 600.62,
      "em": 0
    },
  ascension: {
      "cryoDmg": 24
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "noblesseoblige",
  defaultMains: {
      "sands": "er",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
  subStatPriority: ["er", "hpPct"],
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0), // C1: 爆発終了時エネルギー+15回復
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "フリーズキャッツクロー (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.27,
        "cooldown": 6,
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
            "label": "フリーズキャッツクロー",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.7546,
            "gauge": 1,
            "icdGroup": "diona-e",
            "hits": 5,
            "hitInterval": 0.08
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "特製スピリッツ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.68,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "特製スピリッツ",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.44,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "diona-q-buff",
            "label": "ディオナC6: HP50%超で熟知+200",
            "target": "active",
            "startOffset": 0.5,
            "duration": 12,
            "dynamic": ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { em: 200 } : {}),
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
            "icdGroup": "diona-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
