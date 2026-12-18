import type { CharacterDef } from "../../../types/sim";

export const noelle: CharacterDef = {
  id: "noelle",
  name: "ノエル",
  enName: "Noelle",
  element: "geo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/noelle.webp",
  energyCost: 60,
  base: {
      "hp": 12071.16,
      "atk": 191.16,
      "def": 798.55,
      "em": 0
    },
  ascension: {
      "defPct": 30
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "geoDmg",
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
        "name": "護心鎧 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.3,
        "cooldown": 24,
        "cdGroup": "skill",
        "particles": [],
        "hits": [
          {
            "offset": 0.35,
            "label": "護心鎧",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 2.16,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "大掃除 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2.02,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "noelle-q-conv",
            "label": "ノエルQ 大掃除 (防御72%/C6:122%→攻撃力変換)",
            "target": "self",
            "startOffset": 0.5,
            "duration": 15,
            "dynamic": ({ sourceStats, sourceSlot }) => ({
              atkFlat: sourceStats.def * (sourceSlot.constellation >= 6 ? 1.22 : 0.72),
            }),
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "大掃除",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.2096,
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
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.564,
            "gauge": 1,
            "icdGroup": "noelle-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
