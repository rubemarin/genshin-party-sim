import type { CharacterDef } from "../../../types/sim";

export const rosaria: CharacterDef = {
  id: "rosaria",
  name: "ロサリア",
  enName: "Rosaria",
  element: "cryo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/rosaria.webp",
  energyCost: 60,
  base: {
      "hp": 12288.65,
      "atk": 240.01,
      "def": 709.82,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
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
        "name": "罪喰いの懺悔 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.83,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "罪喰いの懺悔",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.0512,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "臨終の聖礼 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.15,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "臨終の聖礼",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.872,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "rosaria-q-buff",
            "label": "ロサリア A4会心率配布(自身以外最大+15%) & C6物理耐性-20%",
            "target": "party",
            "startOffset": 0.5,
            "duration": 10,
            "dynamic": ({ sourceStats, sourceSlot, targetSlot }) => {
              const isSelf = sourceSlot.charId === targetSlot.charId;
              const shareCr = !isSelf ? Math.min(15, sourceStats.cr * 0.15) : 0;
              return {
                ...(shareCr > 0 ? { cr: shareCr } : {}),
                ...(sourceSlot.constellation >= 6 ? { resShred: { physical: 20 } } : {}),
              };
            },
          }
        ],
        "offFields": [
          {
            "id": "rosaria-q-off",
            "label": "ロサリア 氷槍追撃",
            "startOffset": 2.0,
            "interval": 2.0,
            "count": 6,
            "hit": {
              "label": "ロサリア 氷槍",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 2.376,
              "gauge": 1,
              "icdGroup": "none"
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
            "multiplier": 1.037,
            "gauge": 1,
            "icdGroup": "rosaria-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
