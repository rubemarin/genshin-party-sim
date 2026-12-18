import type { CharacterDef } from "../../../types/sim";

export const xinyan: CharacterDef = {
  id: "xinyan",
  name: "辛炎",
  enName: "Xinyan",
  element: "pyro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/xinyan.webp",
  energyCost: 60,
  base: {
      "hp": 11201.16,
      "atk": 248.5,
      "def": 798.55,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 2 ? { categoryCr: { burst: 100 } } : {}), // C2: 反逆の弾き物理ダメ会心率+100%
  }),
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "情熱の薙ぎ払い (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.03,
        "cooldown": 18,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 4
          }
        ],
        "buffs": [
          {
            "id": "xinyan-a4-c4",
            "label": "辛炎 A4物理ダメ+15% / C4物理耐性-15%",
            "target": "party",
            "startOffset": 0.35,
            "duration": 12,
            "dynamic": ({ sourceSlot }) => ({
              dmgBonus: { physical: 15 },
              resShred: sourceSlot.constellation >= 4 ? { physical: 15 } : {},
            }),
          },
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "情熱の薙ぎ払い",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.0528,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "反逆の弾き (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.43,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.55,
            "label": "反逆の弾き(物理)",
            "category": "burst",
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 6.1344,
            "gauge": 0,
            "icdGroup": "none"
          },
          {
            "offset": 0.85,
            "label": "反逆の弾き(炎継続)",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 0.72,
            "gauge": 1,
            "icdGroup": "xinyan-q",
            "hits": 7,
            "hitInterval": 0.25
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
            "multiplier": 1.513,
            "gauge": 1,
            "icdGroup": "xinyan-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
