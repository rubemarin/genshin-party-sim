import type { CharacterDef } from "../../../types/sim";

export const lynette: CharacterDef = {
  id: "lynette",
  name: "リネット",
  enName: "Lynette",
  element: "anemo",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/lynette.webp",
  energyCost: 70,
  base: {
      "hp": 12397.4,
      "atk": 231.51,
      "def": 711.87,
      "em": 0
    },
  ascension: {
      "anemoDmg": 24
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
        "name": "エニグマティック·フェイント (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "エニグマティック·フェイント",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.824,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "魔術·アストニシングシフト (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.72,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "lynette-a1-atk",
            "label": "リネットA1: チーム全員攻撃力+8〜20%",
            "target": "party",
            "startOffset": 0.5,
            "duration": 10,
            "dynamic": ({ partyElements }) => {
              const distinct = Math.min(4, Math.max(1, new Set(partyElements ?? []).size));
              const atkPct = [0, 8, 12, 16, 20][distinct] ?? 8;
              return { atkPct };
            },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "魔術·アストニシングシフト",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.4976,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "lynette-q-box",
            "label": "びっくり猫ボックス",
            "startOffset": 2.0,
            "interval": 1.5,
            "count": 8,
            "hit": {
              "label": "びっくり猫ボックス",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "atk",
              "multiplier": 0.9216,
              "gauge": 1,
              "icdGroup": "lynette-q"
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
            "multiplier": 0.8516,
            "gauge": 1,
            "icdGroup": "lynette-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
