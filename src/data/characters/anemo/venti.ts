import type { CharacterDef } from "../../../types/sim";

export const venti: CharacterDef = {
  id: "venti",
  name: "ウェンティ",
  enName: "Venti",
  element: "anemo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/venti.webp",
  energyCost: 60,
  base: {
      "hp": 10531.48,
      "atk": 263.1,
      "def": 668.64,
      "em": 0
    },
  ascension: {
      "er": 32
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: {
      "sands": "em",
      "goblet": "em",
      "circlet": "em"
    },
  subStatPriority: [
      "em",
      "er",
      "cr",
      "cd"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "高天の歌 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.63,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "高天の歌",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.968,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "風神の詩 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "flatEnergy": [{ "offset": 8.0, "amount": 15, "target": "party" }],
        "buffs": [
          {
            "id": "venti-c6-shred",
            "label": "ウェンティC6: 風・吸収元素耐性-20%",
            "target": "party",
            "startOffset": 0.85,
            "duration": 10,
            "dynamic": ({ sourceSlot, partyElements }) => {
              if (sourceSlot.constellation < 6) return {};
              const els = partyElements ?? [];
              const resShred: Record<string, number> = { anemo: 20 };
              for (const el of ["pyro", "hydro", "electro", "cryo"] as const) {
                if (els.includes(el)) resShred[el] = 20;
              }
              return { resShred };
            },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "風神の詩",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.6768,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "venti-q-off",
            "label": "ウェンティ 爆発追撃",
            "startOffset": 1.2,
            "interval": 0.5,
            "count": 15,
            "hit": {
              "label": "ウェンティ 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "atk",
              "multiplier": 0.6768,
              "gauge": 1,
              "icdGroup": "venti-qoff"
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
            "multiplier": 0.4029,
            "gauge": 1,
            "icdGroup": "venti-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
