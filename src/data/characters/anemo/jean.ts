import type { CharacterDef } from "../../../types/sim";

export const jean: CharacterDef = {
  id: "jean",
  name: "ジン",
  enName: "Jean",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/jean.webp",
  energyCost: 80,
  base: {
      "hp": 14695.09,
      "atk": 239.18,
      "def": 768.55,
      "em": 0
    },
  ascension: {
      "heal": 22.15
    },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "anemoDmg",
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
        "name": "風圧剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 6,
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
            "label": "風圧剣",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 5.256,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "蒲公英の風 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.47,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "flatEnergy": [{ "offset": 0.5, "amount": 16, "target": "self" }],
        "buffs": [
          {
            "id": "jean-c4-shred",
            "label": "ジンC4: エリア内敵の風耐性-40%",
            "target": "party",
            "startOffset": 0.85,
            "duration": 10,
            "dynamic": ({ sourceSlot }) =>
              sourceSlot.constellation >= 4 ? { resShred: { anemo: 40 } } : {},
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "蒲公英の風",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 7.6464,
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
            "multiplier": 0.9554,
            "gauge": 1,
            "icdGroup": "jean-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
