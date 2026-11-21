import type { CharacterDef } from "../../types/sim";

export const ROSTER_CHARACTERS: CharacterDef[] = [
  {
    "id": "venti",
    "name": "ウェンティ",
    "enName": "Venti",
    "element": "anemo",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/venti.webp",
    "energyCost": 60,
    "base": {
      "hp": 10531.48,
      "atk": 263.1,
      "def": 668.64,
      "em": 0
    },
    "ascension": {
      "er": 32
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "viridescentvenerer",
    "defaultMains": {
      "sands": "em",
      "goblet": "em",
      "circlet": "em"
    },
    "subStatPriority": [
      "em",
      "er",
      "cr",
      "cd"
    ],
    "combos": [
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
            "scaleStat": "em",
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
        "hits": [
          {
            "offset": 0.85,
            "label": "風神の詩",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 0.6768,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "venti-q-off",
            "label": "ウェンティ 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 15,
            "hit": {
              "label": "ウェンティ 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "em",
              "multiplier": 0.68,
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
      }
    ]
  },
  {
    "id": "jean",
    "name": "ジン",
    "enName": "Jean",
    "element": "anemo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/jean.webp",
    "energyCost": 80,
    "base": {
      "hp": 14695.09,
      "atk": 239.18,
      "def": 768.55,
      "em": 0
    },
    "ascension": {
      "heal": 22.15
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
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
      }
    ]
  },
  {
    "id": "aetheranemo",
    "name": "風主人公",
    "enName": "Traveler (Anemo)",
    "element": "anemo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aetheranemo.webp",
    "energyCost": 60,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "旋風の剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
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
            "label": "旋風の剣",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.216,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "激風の息 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "激風の息",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.4544,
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
            "icdGroup": "aetheranemo-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "aloy",
    "name": "アーロイ",
    "enName": "Aloy",
    "element": "cryo",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/aloy.webp",
    "energyCost": 40,
    "base": {
      "hp": 10898.86,
      "atk": 233.92,
      "def": 676.33,
      "em": 0
    },
    "ascension": {
      "cryoDmg": 28.8
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "凍てついた大地 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.1,
        "cooldown": 20,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "凍てついた大地",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.1968,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "ドーンプロフェシー (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.95,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "ドーンプロフェシー",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 6.4656,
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
            "multiplier": 0.3768,
            "gauge": 1,
            "icdGroup": "aloy-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "eula",
    "name": "エウルア",
    "enName": "Eula",
    "element": "cryo",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/eula.webp",
    "energyCost": 80,
    "base": {
      "hp": 13225.58,
      "atk": 342.03,
      "def": 750.88,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "atk_2_2",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "physDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "氷潮の渦 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.48,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "氷潮の渦",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.6352,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "氷浪の光剣 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "氷浪の光剣",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 4.4208,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.7738,
            "gauge": 1,
            "icdGroup": "eula-n",
            "hits": 10,
            "hitInterval": 0.52
          }
        ]
      }
    ]
  },
  {
    "id": "qiqi",
    "name": "七七",
    "enName": "Qiqi",
    "element": "cryo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/qiqi.webp",
    "energyCost": 80,
    "base": {
      "hp": 12368.37,
      "atk": 287.01,
      "def": 922.27,
      "em": 0
    },
    "ascension": {
      "heal": 22.15
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "tenacityofthemillelith",
    "defaultMains": {
      "sands": "er",
      "goblet": "atkPct",
      "circlet": "atkPct"
    },
    "subStatPriority": [
      "er",
      "atkPct",
      "cr"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "仙法·寒病鬼差 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.95,
        "cooldown": 30,
        "cdGroup": "skill",
        "particles": [],
        "hits": [
          {
            "offset": 0.35,
            "label": "仙法·寒病鬼差",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.728,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "qiqi-e-off",
            "label": "七七 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 5,
            "hit": {
              "label": "七七 スキル追撃",
              "category": "skill",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 0.7,
              "gauge": 1,
              "icdGroup": "qiqi-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "仙法·救苦度厄 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.87,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "仙法·救苦度厄",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.1264,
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
            "multiplier": 0.7463,
            "gauge": 1,
            "icdGroup": "qiqi-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "alhaitham",
    "name": "アルハイゼン",
    "enName": "Alhaitham",
    "element": "dendro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/alhaitham.webp",
    "energyCost": 70,
    "base": {
      "hp": 13348.04,
      "atk": 313.32,
      "def": 781.62,
      "em": 0
    },
    "ascension": {
      "dendroDmg": 28.8
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "gildeddreams",
    "defaultMains": {
      "sands": "em",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "em",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "共相·イデア模写 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 18,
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
            "label": "共相·イデア模写",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.4848,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "alhaitham-e-off",
            "label": "アルハイゼン 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 6,
            "hit": {
              "label": "アルハイゼン スキル追撃",
              "category": "skill",
              "element": "dendro",
              "scaleStat": "atk",
              "multiplier": 1.4,
              "gauge": 1,
              "icdGroup": "alhaitham-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "殊境·顕象結縛 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.45,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "殊境·顕象結縛",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.1888,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 0.979,
            "gauge": 1,
            "icdGroup": "alhaitham-n",
            "hits": 10,
            "hitInterval": 0.52
          }
        ]
      }
    ]
  },
  {
    "id": "aetherdendro",
    "name": "草主人公",
    "enName": "Traveler (Dendro)",
    "element": "dendro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aetherdendro.webp",
    "energyCost": 80,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "草縁剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "草縁剣",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 4.1472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "臥草若化 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "臥草若化",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.4429,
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
            "icdGroup": "aetherdendro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "baizhu",
    "name": "白朮",
    "enName": "Baizhu",
    "element": "dendro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/baizhu.webp",
    "energyCost": 80,
    "base": {
      "hp": 13348.04,
      "atk": 192.54,
      "def": 499.56,
      "em": 0
    },
    "ascension": {
      "hpPct": 28.8
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "deepwoodmemories",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
    "subStatPriority": [
      "hpPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "太素診要 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.47,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "太素診要",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "hp",
            "multiplier": 1.4256,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "癒気全形論 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.7,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "癒気全形論",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "hp",
            "multiplier": 1.7472,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "baizhu-q-buff",
            "label": "白朮 Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "reactionDmgBonus": {
                "aggravate": 40,
                "spread": 40,
                "bloom": 100,
                "hyperbloom": 100,
                "burgeon": 100
              }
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
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 0.6727,
            "gauge": 1,
            "icdGroup": "baizhu-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "keqing",
    "name": "刻晴",
    "enName": "Keqing",
    "element": "electro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/keqing.webp",
    "energyCost": 40,
    "base": {
      "hp": 13103.12,
      "atk": 322.89,
      "def": 799.3,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "星辰帰位 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.47,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "星辰帰位",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.9072,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "天街巡遊 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2.03,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "天街巡遊",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.584,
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
            "multiplier": 0.8109,
            "gauge": 1,
            "icdGroup": "keqing-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "aetherelectro",
    "name": "雷主人公",
    "enName": "Traveler (Electro)",
    "element": "electro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aetherelectro.webp",
    "energyCost": 1,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "雷影剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "雷影剣",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.416,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "電光雷轟 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "電光雷轟",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.0592,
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
            "icdGroup": "aetherelectro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "albedo",
    "name": "アルベド",
    "enName": "Albedo",
    "element": "geo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/albedo.webp",
    "energyCost": 40,
    "base": {
      "hp": 13225.58,
      "atk": 251.14,
      "def": 876.15,
      "em": 0
    },
    "ascension": {
      "geoDmg": 28.8
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "goldentroupe",
    "defaultMains": {
      "sands": "defPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "defPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "創生術·擬似陽華 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 4,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 2,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 4.5,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 7,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 9.5,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 12,
            "element": "geo",
            "count": 0.67
          },
          {
            "offset": 14.5,
            "element": "geo",
            "count": 0.67
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "創生術·擬似陽華",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 2.3472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "albedo-e-off",
            "label": "アルベド 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 8,
            "hit": {
              "label": "アルベド スキル追撃",
              "category": "skill",
              "element": "geo",
              "scaleStat": "def",
              "multiplier": 2.4,
              "gauge": 1,
              "icdGroup": "albedo-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "誕生式·大地の潮 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "誕生式·大地の潮",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 6.6096,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "albedo-q-buff",
            "label": "アルベド Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "em": 125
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
            "scaleStat": "def",
            "multiplier": 0.7262,
            "gauge": 1,
            "icdGroup": "albedo-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "aethergeo",
    "name": "岩主人公",
    "enName": "Traveler (Geo)",
    "element": "geo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aethergeo.webp",
    "energyCost": 60,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "星落としの剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "星落としの剣",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 4.464,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "岩潮幾重 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "岩潮幾重",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 2.664,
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
            "icdGroup": "aethergeo-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "aratakiitto",
    "name": "荒瀧一斗",
    "enName": "Arataki Itto",
    "element": "geo",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/aratakiitto.webp",
    "energyCost": 70,
    "base": {
      "hp": 12858.21,
      "atk": 227.22,
      "def": 959.16,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "archaicpetra",
    "defaultMains": {
      "sands": "defPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "defPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "魔殺絶技·岩牛発破！ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 3.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "魔殺絶技·岩牛発破！",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 5.5296,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "最凶鬼王·一斗轟臨！！ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.5,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "最凶鬼王·一斗轟臨！！",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 5.2,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.5662,
            "gauge": 1,
            "icdGroup": "aratakiitto-n",
            "hits": 10,
            "hitInterval": 0.52
          }
        ]
      }
    ]
  },
  {
    "id": "zhongli",
    "name": "鍾離",
    "enName": "Zhongli",
    "element": "geo",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/zhongli.webp",
    "energyCost": 40,
    "base": {
      "hp": 14695.09,
      "atk": 251.14,
      "def": 737.81,
      "em": 0
    },
    "ascension": {
      "geoDmg": 28.8
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "tenacityofthemillelith",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
    "subStatPriority": [
      "hpPct",
      "cr",
      "cd",
      "er"
    ],
    "combos": [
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
            "scaleStat": "hp",
            "multiplier": 0.288,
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
            "duration": 15,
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
              "scaleStat": "hp",
              "multiplier": 0.35,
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
            "scaleStat": "hp",
            "multiplier": 0.35,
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
      }
    ]
  },
  {
    "id": "chiori",
    "name": "千織",
    "enName": "Chiori",
    "element": "geo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/chiori.webp",
    "energyCost": 50,
    "base": {
      "hp": 11437.68,
      "atk": 322.89,
      "def": 953.01,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "goldentroupe",
    "defaultMains": {
      "sands": "defPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "defPct",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "羽袖一触 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 3.5,
            "element": "geo",
            "count": 1.2
          },
          {
            "offset": 7,
            "element": "geo",
            "count": 1.2
          },
          {
            "offset": 10.5,
            "element": "geo",
            "count": 1.2
          },
          {
            "offset": 14,
            "element": "geo",
            "count": 1.2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "羽袖一触",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.4774,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "chiori-e-off",
            "label": "千織 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 10,
            "hit": {
              "label": "千織 スキル追撃",
              "category": "skill",
              "element": "geo",
              "scaleStat": "def",
              "multiplier": 2.1,
              "gauge": 1,
              "icdGroup": "chiori-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "二刀の型·比翼 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.65,
        "cooldown": 13.5,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "二刀の型·比翼",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 4.6138,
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
            "scaleStat": "def",
            "multiplier": 0.9767,
            "gauge": 1,
            "icdGroup": "chiori-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "sigewinne",
    "name": "シグウィン",
    "enName": "Sigewinne",
    "element": "hydro",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/sigewinne.webp",
    "energyCost": 70,
    "base": {
      "hp": 13348.04,
      "atk": 192.54,
      "def": 499.56,
      "em": 0
    },
    "ascension": {
      "hpPct": 28.8
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "ぴょんぴょんハイドロセラピー (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "ぴょんぴょんハイドロセラピー",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 2.4,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "過飽和まごころお注射 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "過飽和まごころお注射",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.2119,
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
            "multiplier": 1.04,
            "gauge": 1,
            "icdGroup": "sigewinne-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "tartaglia",
    "name": "タルタリヤ",
    "enName": "Tartaglia",
    "element": "hydro",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/tartaglia.webp",
    "energyCost": 20,
    "base": {
      "hp": 13103.12,
      "atk": 301.36,
      "def": 814.67,
      "em": 0
    },
    "ascension": {
      "hydroDmg": 28.8
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "atk_2_2",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "魔王の武装·荒波 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "魔王の武装·荒波",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.296,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "極悪技·尽滅閃 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "極悪技·尽滅閃",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 8.352,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.816,
            "gauge": 1,
            "icdGroup": "tartaglia-n",
            "hits": 12,
            "hitInterval": 0.52
          }
        ]
      }
    ]
  },
  {
    "id": "kamisatoayato",
    "name": "神里綾人",
    "enName": "Kamisato Ayato",
    "element": "hydro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/kamisatoayato.webp",
    "energyCost": 80,
    "base": {
      "hp": 13715.42,
      "atk": 298.97,
      "def": 768.55,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "atk_2_2",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "hpPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "神里流·鏡花 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "神里流·鏡花",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.0455,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "神里流·水囿 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "神里流·水囿",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.1962,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "kamisatoayato-q-off",
            "label": "神里綾人 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 10,
            "hit": {
              "label": "神里綾人 爆発追撃",
              "category": "burst",
              "element": "hydro",
              "scaleStat": "atk",
              "multiplier": 1.1,
              "gauge": 1,
              "icdGroup": "kamisatoayato-qoff"
            }
          }
        ]
      },
      {
        "id": "n3c",
        "shortLabel": "コンボ",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.8888,
            "gauge": 1,
            "icdGroup": "kamisatoayato-n",
            "hits": 15,
            "hitInterval": 0.52
          }
        ]
      }
    ]
  },
  {
    "id": "aetherhydro",
    "name": "水主人公",
    "enName": "Traveler (Hydro)",
    "element": "hydro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aetherhydro.webp",
    "energyCost": 80,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "水紋の剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "水紋の剣",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 3.407,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "昇流統水 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "昇流統水",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 1.8336,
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
            "icdGroup": "aetherhydro-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "dehya",
    "name": "ディシア",
    "enName": "Dehya",
    "element": "pyro",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/dehya.webp",
    "energyCost": 70,
    "base": {
      "hp": 15674.77,
      "atk": 265.49,
      "def": 627.91,
      "em": 0
    },
    "ascension": {
      "hpPct": 28.8
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "熔鉄流獄 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.42,
        "cooldown": 20,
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
            "label": "熔鉄流獄",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.0318,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "炎哮獅子咬 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "炎哮獅子咬",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.7766,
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
            "multiplier": 1.2279,
            "gauge": 1,
            "icdGroup": "dehya-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "diluc",
    "name": "ディルック",
    "enName": "Diluc",
    "element": "pyro",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/diluc.webp",
    "energyCost": 40,
    "base": {
      "hp": 12980.67,
      "atk": 334.85,
      "def": 783.93,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "逆焔の刃 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.5,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 1.33
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "逆焔の刃",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.6992,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "黎明 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 2.3,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "黎明",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.672,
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
            "multiplier": 1.7731,
            "gauge": 1,
            "icdGroup": "diluc-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "aetherpyro",
    "name": "炎主人公",
    "enName": "Traveler (Pyro)",
    "element": "pyro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aetherpyro.webp",
    "energyCost": 70,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "scrolloftheheroofcindercity",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "流火の剣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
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
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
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
      }
    ]
  },
  {
    "id": "ifa",
    "name": "イファ",
    "enName": "Ifa",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/ifa.webp",
    "energyCost": 60,
    "base": {
      "hp": 10081.05,
      "atk": 178.41,
      "def": 605.4,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "天翔ける守護 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 7.5,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "天翔ける守護",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.4005,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "複合鎮静フィールド (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "複合鎮静フィールド",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 9.1526,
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
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.9649,
            "gauge": 1,
            "icdGroup": "ifa-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "jahoda",
    "name": "ヤフォダ",
    "enName": "Jahoda",
    "element": "anemo",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/jahoda.webp",
    "energyCost": 70,
    "base": {
      "hp": 9646.05,
      "atk": 223.02,
      "def": 580.14,
      "em": 0
    },
    "ascension": {
      "heal": 18.46
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "奇策・財宝分配法 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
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
            "label": "奇策・財宝分配法",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.862,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "秘器・狩人の七つ道具 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.6,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "秘器・狩人の七つ道具",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 3.7296,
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
            "multiplier": 0.8238,
            "gauge": 1,
            "icdGroup": "jahoda-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "lynette",
    "name": "リネット",
    "enName": "Lynette",
    "element": "anemo",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/lynette.webp",
    "energyCost": 70,
    "base": {
      "hp": 12397.4,
      "atk": 231.51,
      "def": 711.87,
      "em": 0
    },
    "ascension": {
      "anemoDmg": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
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
      }
    ]
  },
  {
    "id": "shikanoinheizou",
    "name": "鹿野院平蔵",
    "enName": "Shikanoin Heizou",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/shikanoinheizou.webp",
    "energyCost": 40,
    "base": {
      "hp": 10657.42,
      "atk": 225.14,
      "def": 683.89,
      "em": 0
    },
    "ascension": {
      "anemoDmg": 24
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "戮心拳 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "戮心拳",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.0954,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "廻風蹴 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.15,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "廻風蹴",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 5.6644,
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
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.6745,
            "gauge": 1,
            "icdGroup": "shikanoinheizou-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "sayu",
    "name": "早柚",
    "enName": "Sayu",
    "element": "anemo",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/sayu.webp",
    "energyCost": 80,
    "base": {
      "hp": 11853.66,
      "atk": 244.26,
      "def": 744.63,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "嗚呼流·風隠急進 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "嗚呼流·風隠急進",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.648,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "嗚呼流·影貉繚乱 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.07,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "嗚呼流·影貉繚乱",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.1024,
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
            "multiplier": 1.428,
            "gauge": 1,
            "icdGroup": "sayu-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "lanyan",
    "name": "藍硯",
    "enName": "Lan Yan",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/lanyan.webp",
    "energyCost": 60,
    "base": {
      "hp": 9243.68,
      "atk": 250.63,
      "def": 580.14,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "viridescentvenerer",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "atkPct"
    },
    "subStatPriority": [
      "atkPct",
      "er",
      "em"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "鳳跡随翦舞 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 16,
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
            "label": "鳳跡随翦舞",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.7326,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "lanyan-e-buff",
            "label": "藍硯 Eバフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "em": 60
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "月踏む鶴弦 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.25,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "月踏む鶴弦",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.3392,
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
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.7459,
            "gauge": 1,
            "icdGroup": "lanyan-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "kaeya",
    "name": "ガイア",
    "enName": "Kaeya",
    "element": "cryo",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/kaeya.webp",
    "energyCost": 60,
    "base": {
      "hp": 11636.16,
      "atk": 223.02,
      "def": 791.72,
      "em": 0
    },
    "ascension": {
      "er": 26.67
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "霜の襲撃 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 2.67
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "霜の襲撃",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.4416,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "凛冽なる輪舞 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.28,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "凛冽なる輪舞",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.3968,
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
            "multiplier": 1.0625,
            "gauge": 1,
            "icdGroup": "kaeya-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "charlotte",
    "name": "シャルロット",
    "enName": "Charlotte",
    "element": "cryo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/charlotte.webp",
    "energyCost": 80,
    "base": {
      "hp": 10766.17,
      "atk": 173.1,
      "def": 546.02,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "フレーミング·氷点法 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 10,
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
            "label": "フレーミング·氷点法",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.2096,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "スチルフォト·多角的立証 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.13,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "スチルフォト·多角的立証",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.3971,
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
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.8972,
            "gauge": 1,
            "icdGroup": "charlotte-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "diona",
    "name": "ディオナ",
    "enName": "Diona",
    "element": "cryo",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/diona.webp",
    "energyCost": 80,
    "base": {
      "hp": 9569.93,
      "atk": 212.4,
      "def": 600.62,
      "em": 0
    },
    "ascension": {
      "cryoDmg": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "noblesseoblige",
    "defaultMains": {
      "sands": "er",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
    "subStatPriority": [
      "er",
      "hpPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "フリーズキャッツクロー (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.27,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "フリーズキャッツクロー",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "hp",
            "multiplier": 0.7546,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "特製スピリッツ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.68,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "特製スピリッツ",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "hp",
            "multiplier": 1.44,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "diona-q-buff",
            "label": "ディオナ Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "em": 200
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
            "multiplier": 0.714,
            "gauge": 1,
            "icdGroup": "diona-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "freminet",
    "name": "フレミネ",
    "enName": "Freminet",
    "element": "cryo",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/freminet.webp",
    "energyCost": 60,
    "base": {
      "hp": 12071.16,
      "atk": 254.88,
      "def": 708.46,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "プレッシャー·フロウ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "プレッシャー·フロウ",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.4947,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "シャドウハンターの奇襲 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.85,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "シャドウハンターの奇襲",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.7312,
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
            "multiplier": 1.6652,
            "gauge": 1,
            "icdGroup": "freminet-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "mika",
    "name": "ミカ",
    "enName": "Mika",
    "element": "cryo",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/mika.webp",
    "energyCost": 70,
    "base": {
      "hp": 12506.15,
      "atk": 223.02,
      "def": 713.23,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "スターフロストスワール (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.62,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スターフロストスワール",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.2096,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "スカイフェザーソング (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.98,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "スカイフェザーソング",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.2,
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
            "multiplier": 0.8552,
            "gauge": 1,
            "icdGroup": "mika-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "layla",
    "name": "レイラ",
    "enName": "Layla",
    "element": "cryo",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/layla.webp",
    "energyCost": 40,
    "base": {
      "hp": 11092.41,
      "atk": 216.65,
      "def": 655.22,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "垂裳凛然の夜 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "垂裳凛然の夜",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.2304,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "星流揺籠の夢 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.08,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "星流揺籠の夢",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.2,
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
            "multiplier": 1.0124,
            "gauge": 1,
            "icdGroup": "layla-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "rosaria",
    "name": "ロサリア",
    "enName": "Rosaria",
    "element": "cryo",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/rosaria.webp",
    "energyCost": 60,
    "base": {
      "hp": 12288.65,
      "atk": 240.01,
      "def": 709.82,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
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
            "label": "ロサリア Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "cr": 15
            }
          }
        ],
        "offFields": [
          {
            "id": "rosaria-q-off",
            "label": "ロサリア 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 6,
            "hit": {
              "label": "ロサリア 爆発追撃",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 2.38,
              "gauge": 1,
              "icdGroup": "rosaria-qoff"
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
      }
    ]
  },
  {
    "id": "chongyun",
    "name": "重雲",
    "enName": "Chongyun",
    "element": "cryo",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/chongyun.webp",
    "energyCost": 40,
    "base": {
      "hp": 10983.66,
      "atk": 223.02,
      "def": 648.4,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "霊刃·重華積霜 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "霊刃·重華積霜",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.0967,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "霊刃·雲開星落 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.32,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "霊刃·雲開星落",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.5632,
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
            "multiplier": 1.3838,
            "gauge": 1,
            "icdGroup": "chongyun-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "kaveh",
    "name": "カーヴェ",
    "enName": "Kaveh",
    "element": "dendro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/kaveh.webp",
    "energyCost": 80,
    "base": {
      "hp": 11962.41,
      "atk": 233.64,
      "def": 750.77,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "精緻なる絵図 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "精緻なる絵図",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.672,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "ムカルナスの描像 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.7,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "ムカルナスの描像",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.88,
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
            "multiplier": 1.506,
            "gauge": 1,
            "icdGroup": "kaveh-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "collei",
    "name": "コレイ",
    "enName": "Collei",
    "element": "dendro",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/collei.webp",
    "energyCost": 60,
    "base": {
      "hp": 9787.42,
      "atk": 199.65,
      "def": 600.62,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "花触葉讃 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.1,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "花触葉讃",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.7216,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "ニャンコトレジャー (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.1,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "ニャンコトレジャー",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.6328,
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
            "multiplier": 0.8619,
            "gauge": 1,
            "icdGroup": "collei-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "yaoyao",
    "name": "ヨォーヨ",
    "enName": "Yaoyao",
    "element": "dendro",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/yaoyao.webp",
    "energyCost": 80,
    "base": {
      "hp": 12288.65,
      "atk": 212.4,
      "def": 750.77,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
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
      }
    ]
  },
  {
    "id": "kirara",
    "name": "綺良々",
    "enName": "Kirara",
    "element": "dendro",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/kirara.webp",
    "energyCost": 60,
    "base": {
      "hp": 12179.9,
      "atk": 223.02,
      "def": 546.02,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "にゃんにゃん町飛脚 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.55,
        "cooldown": 8,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "にゃんにゃん町飛脚",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.872,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "秘法·サプライズ特別配送 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.95,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "秘法·サプライズ特別配送",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 10.2643,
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
            "multiplier": 0.9469,
            "gauge": 1,
            "icdGroup": "kirara-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "iansan",
    "name": "イアンサ",
    "enName": "Iansan",
    "element": "electro",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/iansan.webp",
    "energyCost": 70,
    "base": {
      "hp": 10657.42,
      "atk": 257,
      "def": 638.16,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "scrolloftheheroofcindercity",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "atkPct"
    },
    "subStatPriority": [
      "atkPct",
      "er",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "サンダーボルト・スプリント (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.55,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "サンダーボルト・スプリント",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 5.1552,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "力の三原則 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.68,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "力の三原則",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 7.7472,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "iansan-q-buff",
            "label": "イアンサ Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "atkFlat": 690,
              "dmgBonus": {
                "all": 25
              }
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
            "multiplier": 0.9286,
            "gauge": 1,
            "icdGroup": "iansan-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "ororon",
    "name": "オロルン",
    "enName": "Ororon",
    "element": "electro",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/ororon.webp",
    "energyCost": 60,
    "base": {
      "hp": 9243.68,
      "atk": 244.26,
      "def": 586.97,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "scrolloftheheroofcindercity",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "冥色のタイトロープ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.48,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "冥色のタイトロープ",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.5568,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "ororon-e-off",
            "label": "オロルン 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 8,
            "hit": {
              "label": "オロルン スキル追撃",
              "category": "skill",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 1.6,
              "gauge": 1,
              "icdGroup": "ororon-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "闇声の残響 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.02,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "闇声の残響",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.1389,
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
            "multiplier": 1.0011,
            "gauge": 1,
            "icdGroup": "ororon-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "sethos",
    "name": "セトス",
    "enName": "Sethos",
    "element": "electro",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/sethos.webp",
    "energyCost": 60,
    "base": {
      "hp": 9787.42,
      "atk": 227.26,
      "def": 559.67,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "古儀·鳴砂牽雷 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.5,
        "cooldown": 8,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "古儀·鳴砂牽雷",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.0808,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "秘儀·瞑光貫影 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.83,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "秘儀·瞑光貫影",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 5.2,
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
            "multiplier": 1.04,
            "gauge": 1,
            "icdGroup": "sethos-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "dori",
    "name": "ドリー",
    "enName": "Dori",
    "element": "electro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/dori.webp",
    "energyCost": 3,
    "base": {
      "hp": 12397.4,
      "atk": 223.02,
      "def": 723.47,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "ジンニーランプ·トラブルシューター (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.72,
        "cooldown": 9,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "ジンニーランプ·トラブルシューター",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.651,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "アルカサルザライの極上サービス (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "アルカサルザライの極上サービス",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.2859,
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
            "multiplier": 1.7833,
            "gauge": 1,
            "icdGroup": "dori-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "lisa",
    "name": "リサ",
    "enName": "Lisa",
    "element": "electro",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/lisa.webp",
    "energyCost": 80,
    "base": {
      "hp": 9569.93,
      "atk": 231.51,
      "def": 573.32,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "蒼雷 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.33,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "蒼雷",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.44,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "薔薇の雷光 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "薔薇の雷光",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.6581,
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
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.7128,
            "gauge": 1,
            "icdGroup": "lisa-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "razor",
    "name": "レザー",
    "enName": "Razor",
    "element": "electro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/razor.webp",
    "energyCost": 80,
    "base": {
      "hp": 11962.41,
      "atk": 233.64,
      "def": 750.77,
      "em": 0
    },
    "ascension": {
      "physicalDmg": 30
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "鋭い爪と蒼雷 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1.25,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "鋭い爪と蒼雷",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.5856,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "雷牙 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.05,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "雷牙",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.88,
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
            "multiplier": 1.7113,
            "gauge": 1,
            "icdGroup": "razor-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "kukishinobu",
    "name": "久岐忍",
    "enName": "Kuki Shinobu",
    "element": "electro",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/kukishinobu.webp",
    "energyCost": 60,
    "base": {
      "hp": 12288.65,
      "atk": 212.4,
      "def": 750.77,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "flowerofparadiselost",
    "defaultMains": {
      "sands": "em",
      "goblet": "em",
      "circlet": "em"
    },
    "subStatPriority": [
      "em",
      "hpPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "越祓雷草の輪 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.83,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 4.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 7.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 10.5,
            "element": "electro",
            "count": 0.7
          },
          {
            "offset": 13.5,
            "element": "electro",
            "count": 0.7
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "越祓雷草の輪",
            "category": "skill",
            "element": "electro",
            "scaleStat": "em",
            "multiplier": 1.3628,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "kukishinobu-e-off",
            "label": "久岐忍 追撃",
            "startOffset": 1.5,
            "interval": 1.5,
            "count": 10,
            "hit": {
              "label": "久岐忍 スキル追撃",
              "category": "skill",
              "element": "electro",
              "scaleStat": "em",
              "multiplier": 0.45,
              "gauge": 1,
              "icdGroup": "kukishinobu-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "御詠鳴神刈山祭 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.03,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "御詠鳴神刈山祭",
            "category": "burst",
            "element": "electro",
            "scaleStat": "em",
            "multiplier": 0.4542,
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
            "multiplier": 0.9639,
            "gauge": 1,
            "icdGroup": "kukishinobu-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "kujousara",
    "name": "九条裟羅",
    "enName": "Kujou Sara",
    "element": "electro",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/kujousara.webp",
    "energyCost": 80,
    "base": {
      "hp": 9569.93,
      "atk": 195.41,
      "def": 627.92,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "er",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "er",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "烏天狗雷霆召呪 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.83,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "烏天狗雷霆召呪",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.2637,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "kujousara-e-buff",
            "label": "九条裟羅 Eバフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "atkFlat": 680,
              "cd": 60
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "煌煌千道鎮式 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "煌煌千道鎮式",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 7.3728,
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
            "multiplier": 0.7293,
            "gauge": 1,
            "icdGroup": "kujousara-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "beidou",
    "name": "北斗",
    "enName": "Beidou",
    "element": "electro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/beidou.webp",
    "energyCost": 80,
    "base": {
      "hp": 13049.9,
      "atk": 225.14,
      "def": 648.4,
      "em": 0
    },
    "ascension": {
      "electroDmg": 24
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "er",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "浪追い (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 7.5,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "浪追い",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.1888,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "雷斫り (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.77,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "雷斫り",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.1888,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "beidou-q-off",
            "label": "北斗 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 12,
            "hit": {
              "label": "北斗 爆発追撃",
              "category": "burst",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 2.04,
              "gauge": 1,
              "icdGroup": "beidou-qoff"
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
            "multiplier": 1.4059,
            "gauge": 1,
            "icdGroup": "beidou-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "kachina",
    "name": "カチーナ",
    "enName": "Kachina",
    "element": "geo",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/kachina.webp",
    "energyCost": 70,
    "base": {
      "hp": 11799.28,
      "atk": 216.65,
      "def": 792.41,
      "em": 0
    },
    "ascension": {
      "geoDmg": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "いけ、ぐるぐるコマちゃん！ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.75,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "いけ、ぐるぐるコマちゃん！",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.5797,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "さあ、本気出すよ！ (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "さあ、本気出すよ！",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 6.9264,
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
            "multiplier": 0.9765,
            "gauge": 1,
            "icdGroup": "kachina-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "gorou",
    "name": "ゴロー",
    "enName": "Gorou",
    "element": "geo",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/gorou.webp",
    "energyCost": 80,
    "base": {
      "hp": 9569.93,
      "atk": 182.66,
      "def": 648.4,
      "em": 0
    },
    "ascension": {
      "geoDmg": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "noblesseoblige",
    "defaultMains": {
      "sands": "er",
      "goblet": "defPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "defPct",
      "cr"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "犬坂の遠吠え方円陣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.77,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "犬坂の遠吠え方円陣",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.9296,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "gorou-e-buff",
            "label": "ゴロー Eバフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "defFlat": 438,
              "dmgBonus": {
                "geo": 15
              },
              "cd": 40
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "獣牙突撃陣形戦法 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.92,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "獣牙突撃陣形戦法",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.7679,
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
            "scaleStat": "def",
            "multiplier": 0.7463,
            "gauge": 1,
            "icdGroup": "gorou-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "noelle",
    "name": "ノエル",
    "enName": "Noelle",
    "element": "geo",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/noelle.webp",
    "energyCost": 60,
    "base": {
      "hp": 12071.16,
      "atk": 191.16,
      "def": 798.55,
      "em": 0
    },
    "ascension": {
      "defPct": 30
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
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
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 1.564,
            "gauge": 1,
            "icdGroup": "noelle-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "yunjin",
    "name": "雲菫",
    "enName": "Yun Jin",
    "element": "geo",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/yunjin.webp",
    "energyCost": 60,
    "base": {
      "hp": 10657.42,
      "atk": 191.16,
      "def": 734.39,
      "em": 0
    },
    "ascension": {
      "er": 26.67
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "noblesseoblige",
    "defaultMains": {
      "sands": "defPct",
      "goblet": "defPct",
      "circlet": "defPct"
    },
    "subStatPriority": [
      "defPct",
      "er",
      "cr"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "旋雲開相 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.98,
        "cooldown": 7.38,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "旋雲開相",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 2.6842,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "破嶂の旌儀 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.92,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "破嶂の旌儀",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 4.392,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "yunjin-q-buff",
            "label": "雲菫 Qバフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "normal": 45
              }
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
            "scaleStat": "def",
            "multiplier": 0.8007,
            "gauge": 1,
            "icdGroup": "yunjin-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "ningguang",
    "name": "凝光",
    "enName": "Ningguang",
    "element": "geo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/ningguang.webp",
    "energyCost": 40,
    "base": {
      "hp": 9787.42,
      "atk": 212.4,
      "def": 573.32,
      "em": 0
    },
    "ascension": {
      "geoDmg": 24
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "璇璣屏 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 1,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 3.33
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "璇璣屏",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 4.1472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "天権崩玉 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.63,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "天権崩玉",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.5653,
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
            "multiplier": 0.504,
            "gauge": 1,
            "icdGroup": "ningguang-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "aino",
    "name": "アイノ",
    "enName": "Aino",
    "element": "hydro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/aino.webp",
    "energyCost": 50,
    "base": {
      "hp": 11201.16,
      "atk": 242.13,
      "def": 607.44,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "silkenmoonsserenade",
    "defaultMains": {
      "sands": "er",
      "goblet": "em",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "em",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "アイデアキャッチャー (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.82,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "アイデアキャッチャー",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "em",
            "multiplier": 1.1808,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "お水ひえひえ装置 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.9,
        "cooldown": 13.5,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "お水ひえひえ装置",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "em",
            "multiplier": 0.362,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "aino-q-off",
            "label": "アイノ 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 8,
            "hit": {
              "label": "アイノ 爆発追撃",
              "category": "burst",
              "element": "hydro",
              "scaleStat": "em",
              "multiplier": 1.2,
              "gauge": 1,
              "icdGroup": "aino-qoff"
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
            "multiplier": 1.3145,
            "gauge": 1,
            "icdGroup": "aino-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "candace",
    "name": "キャンディス",
    "enName": "Candace",
    "element": "hydro",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/candace.webp",
    "energyCost": 60,
    "base": {
      "hp": 10874.91,
      "atk": 212.4,
      "def": 682.52,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "聖儀·蒼鷺による庇護 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.42,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "聖儀·蒼鷺による庇護",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.216,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "聖儀·灰鴒の呼び潮 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.82,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "聖儀·灰鴒の呼び潮",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 5.2,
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
            "multiplier": 1.2019,
            "gauge": 1,
            "icdGroup": "candace-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "dahlia",
    "name": "ダリア",
    "enName": "Dahlia",
    "element": "hydro",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/dahlia.webp",
    "energyCost": 60,
    "base": {
      "hp": 12506.15,
      "atk": 189.03,
      "def": 559.67,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniussword",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "受洗の礼典 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 9,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "受洗の礼典",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 4.1904,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "純光の祈り (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.87,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "純光の祈り",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 7.3152,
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
            "multiplier": 0.8608,
            "gauge": 1,
            "icdGroup": "dahlia-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "barbara",
    "name": "バーバラ",
    "enName": "Barbara",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/barbara.webp",
    "energyCost": 80,
    "base": {
      "hp": 9787.42,
      "atk": 159.3,
      "def": 668.87,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "公演、開始♪ (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.88,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [],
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
        "hits": [
          {
            "offset": 0.85,
            "label": "シャイニングミラクル♪",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 5.2,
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
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.6811,
            "gauge": 1,
            "icdGroup": "barbara-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "amber",
    "name": "アンバー",
    "enName": "Amber",
    "element": "pyro",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/amber.webp",
    "energyCost": 40,
    "base": {
      "hp": 9461.18,
      "atk": 223.02,
      "def": 600.62,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "爆弾人形 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.38,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "爆弾人形",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.2176,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "矢の雨 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "矢の雨",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 0.5054,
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
            "multiplier": 0.714,
            "gauge": 1,
            "icdGroup": "amber-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "thoma",
    "name": "トーマ",
    "enName": "Thoma",
    "element": "pyro",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/thoma.webp",
    "energyCost": 80,
    "base": {
      "hp": 10331.17,
      "atk": 201.78,
      "def": 750.77,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "烈炎侍立 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 3.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "烈炎侍立",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.6352,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "真紅熾炎の大鎧 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "真紅熾炎の大鎧",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.584,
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
            "multiplier": 0.8775,
            "gauge": 1,
            "icdGroup": "thoma-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "yanfei",
    "name": "煙緋",
    "enName": "Yanfei",
    "element": "pyro",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/yanfei.webp",
    "energyCost": 80,
    "base": {
      "hp": 9352.43,
      "atk": 240.01,
      "def": 586.97,
      "em": 0
    },
    "ascension": {
      "pyroDmg": 24
    },
    "defaultWeaponId": "thewidsith",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "丹書契約 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 9,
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
            "label": "丹書契約",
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
        "name": "契約成立 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.77,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "契約成立",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.2832,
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
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.0501,
            "gauge": 1,
            "icdGroup": "yanfei-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "xiangling",
    "name": "香菱",
    "enName": "Xiangling",
    "element": "pyro",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/xiangling.webp",
    "energyCost": 80,
    "base": {
      "hp": 10874.91,
      "atk": 225.14,
      "def": 668.87,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "er",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "er",
      "em",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "グゥオパァー出撃 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.63,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "pyro",
            "count": 1
          },
          {
            "offset": 3,
            "element": "pyro",
            "count": 1
          },
          {
            "offset": 4.5,
            "element": "pyro",
            "count": 1
          },
          {
            "offset": 6,
            "element": "pyro",
            "count": 1
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "グゥオパァー出撃",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.003,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "旋火輪 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 1.32,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "旋火輪",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.296,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "xiangling-q-off",
            "label": "香菱 爆発追撃",
            "startOffset": 1.5,
            "interval": 1,
            "count": 12,
            "hit": {
              "label": "香菱 爆発追撃",
              "category": "burst",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 2.38,
              "gauge": 1,
              "icdGroup": "xiangling-qoff"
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
            "multiplier": 0.8313,
            "gauge": 1,
            "icdGroup": "xiangling-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  },
  {
    "id": "xinyan",
    "name": "辛炎",
    "enName": "Xinyan",
    "element": "pyro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/xinyan.webp",
    "energyCost": 60,
    "base": {
      "hp": 11201.16,
      "atk": 248.5,
      "def": 798.55,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "serpentspine",
    "defaultArtifactId": "emblemofseveredfate",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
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
            "offset": 0.85,
            "label": "反逆の弾き",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 6.1344,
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
            "multiplier": 1.513,
            "gauge": 1,
            "icdGroup": "xinyan-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      }
    ]
  }
];
