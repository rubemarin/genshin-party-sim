import type { CharacterDef } from "../../../types/sim";

export const zhongli: CharacterDef = {
  id: "zhongli",
  name: "鍾離",
  enName: "Zhongli",
  element: "geo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/zhongli.webp",
  energyCost: 40,
  base: {
      "hp": 14695.09,
      "atk": 251.14,
      "def": 737.81,
      "em": 0
    },
  ascension: {
      "geoDmg": 28.8
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
  subStatPriority: ["hpPct", "cr", "cd", "er"],
  passive: ({ stats }) => ({
    // A4: 通常+1.39%HP、岩脊/共鳴+1.9%HP、天星+33%HP 実数加算
    flatDmg: {
      normal: stats.hp * 0.0139,
      skill: stats.hp * 0.019,
      burst: stats.hp * 0.33,
    },
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "地心 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.62,
        "cooldown": 4,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 2,
            "element": "geo",
            "count": 0.5
          },
          {
            "offset": 5,
            "element": "geo",
            "count": 0.5
          },
          {
            "offset": 8,
            "element": "geo",
            "count": 0.5
          },
          {
            "offset": 11,
            "element": "geo",
            "count": 0.5
          },
          {
            "offset": 14,
            "element": "geo",
            "count": 0.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "地心",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.44,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "zhongli-e-buff",
            "label": "鍾離 Eバフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 20,
            "stats": {
              "resShred": {
                "all": 20
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "zhongli-e-off",
            "label": "鍾離 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 6,
            "hit": {
              "label": "鍾離 スキル追撃",
              "category": "skill",
              "element": "geo",
              "scaleStat": "atk",
              "multiplier": 0.576,
              "gauge": 1,
              "icdGroup": "zhongli-off"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "天星 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2.3,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "天星",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 8.9972,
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
            "multiplier": 0.6082,
            "gauge": 1,
            "icdGroup": "zhongli-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
