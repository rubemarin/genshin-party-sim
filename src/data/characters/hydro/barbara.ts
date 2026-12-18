import type { CharacterDef } from "../../../types/sim";

export const barbara: CharacterDef = {
  id: "barbara",
  name: "バーバラ",
  enName: "Barbara",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/barbara.webp",
  energyCost: 80,
  base: {
      "hp": 9787.42,
      "atk": 159.3,
      "def": 668.87,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "hydroDmg",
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
        "name": "公演、開始♪ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.88,
        "cooldown": 32,
        "cdGroup": "skill",
        "particles": [],
        "buffs": [
          {
            "id": "barbara-c2-hydro",
            "label": "バーバラC2: 出場キャラ水ダメ+15%",
            "target": "active",
            "startOffset": 0.35,
            "duration": 15,
            "dynamic": ({ sourceSlot }) =>
              sourceSlot.constellation >= 2 ? { dmgBonus: { hydro: 15 } } : {},
          },
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "公演、開始♪",
            "category": "skill",
            "element": "hydro",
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
        "name": "シャイニングミラクル♪ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": []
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
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.6811,
            "gauge": 1,
            "icdGroup": "barbara-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
