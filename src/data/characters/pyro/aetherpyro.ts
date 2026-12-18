import type { CharacterDef } from "../../../types/sim";

export const aetherpyro: CharacterDef = {
  id: "aetherpyro",
  name: "炎主人公",
  enName: "Traveler (Pyro)",
  element: "pyro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetherpyro.webp",
  energyCost: 70,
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
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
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
        "name": "流火の剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 18,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "流火の剣",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 0.5054,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "aetherpyro-e-buff",
            "label": "炎主人公 Eバフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "all": 15
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "aetherpyro-e-off",
            "label": "炎主人公 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 8,
            "hit": {
              "label": "炎主人公 スキル追撃",
              "category": "skill",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 1.4,
              "gauge": 1,
              "icdGroup": "aetherpyro-off"
            }
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "燎原の灼炎 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "aetherpyro-c4",
            "label": "炎主人公C4: 炎ダメ+20%",
            "target": "self",
            "startOffset": 0.85,
            "duration": 9,
            "dynamic": ({ sourceSlot }) =>
              sourceSlot.constellation >= 4 ? { dmgBonus: { pyro: 20 } } : {},
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "燎原の灼炎",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 7.6896,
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
            "multiplier": 0.8789,
            "gauge": 1,
            "icdGroup": "aetherpyro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
