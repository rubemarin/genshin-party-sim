import type { CharacterDef } from "../../../types/sim";

export const yaoyao: CharacterDef = {
  id: "yaoyao",
  name: "ヨォーヨ",
  enName: "Yaoyao",
  element: "dendro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/yaoyao.webp",
  energyCost: 80,
  base: {
      "hp": 12288.65,
      "atk": 212.4,
      "def": 750.77,
      "em": 0
    },
  ascension: {
      "hpPct": 24
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "dendroDmg",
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
        "name": "祥雲団々落清白 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.83,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "祥雲団々落清白",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 0.5386,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "玉顆珊々月中落 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "玉顆珊々月中落",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.0621,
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
            "multiplier": 1.0082,
            "gauge": 1,
            "icdGroup": "yaoyao-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
