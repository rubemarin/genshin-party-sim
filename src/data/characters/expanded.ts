import type { CharacterDef } from "../../types/sim";

export const EXPANDED_CHARACTERS: CharacterDef[] = [
  {
    "id": "anastasia",
    "name": "アナスターシャ",
    "enName": "anastasia",
    "element": "cryo",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/anastasia.webp",
    "energyCost": 50,
    "base": {
      "hp": 12735.75,
      "atk": 356.38,
      "def": 778.55,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "enablesStellarConduct": true,
    "enablesStellarSwirl": true,
    "defaultWeaponId": "silverdawn",
    "defaultArtifactId": "heartofthefurnace",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "cd"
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
        "name": "極星の聖裁 (長押し283.7% + 蒼星の聖冠追撃)",
        "kind": "skill",
        "duration": 0.58,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 5
          }
        ],
        "buffs": [
          {
            "id": "anastasia-a1",
            "label": "煌夜の威厳 (チーム会心ダメ+12%)",
            "target": "party",
            "startOffset": 0.2,
            "duration": 20,
            "stats": {
              "cd": 12
            }
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "極星の聖裁 (283.7%)",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.837,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "anastasia-crown",
            "label": "蒼星の聖冠",
            "startOffset": 1.8,
            "interval": 2,
            "count": 6,
            "hit": {
              "label": "蒼星の聖冠 (星電導 60.5%)",
              "category": "stellarConduct",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 0.605,
              "gauge": 1,
              "icdGroup": "anastasia-off",
              "stellarType": "conduct"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "新世界へ (凱旋400.8% + 明けゆく永夜561.1% 星電導)",
        "kind": "burst",
        "duration": 1.82,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "anastasia-q-buff",
            "label": "新世界へ (星反応ダメ+30%)",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "stellarDmgBonus": 30
            }
          }
        ],
        "hits": [
          {
            "offset": 0.7,
            "label": "新世界へ 初撃 (360.7%)",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.607,
            "gauge": 1,
            "icdGroup": "none"
          },
          {
            "offset": 1.1,
            "label": "凱旋 (星電導 400.8%)",
            "category": "stellarConduct",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 4.008,
            "gauge": 1,
            "icdGroup": "none",
            "stellarType": "conduct"
          },
          {
            "offset": 1.5,
            "label": "明けゆく永夜 (星電導 561.1%)",
            "category": "stellarConduct",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 5.611,
            "gauge": 2,
            "icdGroup": "none",
            "stellarType": "conduct"
          }
        ]
      },
      {
        "id": "he_q_2n5_se",
        "shortLabel": "2N5+sE",
        "name": "氷の女皇 強化2N5 + 聖冠星電導連撃 (Lv10公式)",
        "kind": "normal",
        "duration": 7.5,
        "hits": [
          {
            "offset": 0.3,
            "label": "強化氷連撃 (112.9%〜)",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.25,
            "gauge": 1,
            "icdGroup": "anastasia-n",
            "hits": 10,
            "hitInterval": 0.5
          },
          {
            "offset": 1,
            "label": "強化星電導連撃",
            "category": "stellarConduct",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.95,
            "gauge": 1,
            "icdGroup": "none",
            "hits": 6,
            "hitInterval": 1,
            "stellarType": "conduct"
          }
        ]
      }
    ]
  },
  {
    "id": "arlecchino",
    "name": "アルレッキーノ",
    "enName": "Arlecchino",
    "element": "pyro",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/arlecchino.png",
    "energyCost": 60,
    "base": {
      "hp": 13103.12,
      "atk": 342.03,
      "def": 764.71,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "crimsonmoonssemblance",
    "defaultArtifactId": "fragmentofharmonicwhimsy",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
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
        "name": "万象すべて灰に帰す",
        "kind": "skill",
        "duration": 1,
        "cooldown": 30,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "万象すべて灰に帰す",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 0.2671,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "昇りゆく凶月",
        "kind": "burst",
        "duration": 2.42,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 6.6672,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "ca_6n3d",
        "shortLabel": "CA 6N3D",
        "name": "命の契約回収 + 強化通常連撃",
        "kind": "normal",
        "duration": 8.4,
        "hits": [
          {
            "offset": 0.35,
            "label": "CA 6N3D",
            "category": "normal",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.35,
            "gauge": 1,
            "icdGroup": "arlecchino-main",
            "hits": 14,
            "hitInterval": 0.56
          }
        ]
      }
    ]
  },
  {
    "id": "ineffa",
    "name": "イネファ",
    "enName": "Ineffa",
    "element": "electro",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/ineffa.png",
    "energyCost": 60,
    "base": {
      "hp": 12613.29,
      "atk": 330.07,
      "def": 827.73,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "fracturedhalo",
    "defaultArtifactId": "aubadeofmorningstarandmoon",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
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
        "name": "スキル (シールド + 月感電継続追撃)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "electro",
            "count": 1
          },
          {
            "offset": 4.5,
            "element": "electro",
            "count": 1
          },
          {
            "offset": 7.5,
            "element": "electro",
            "count": 1
          },
          {
            "offset": 10.5,
            "element": "electro",
            "count": 1
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.5552,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "ineffa-e-buff",
            "label": "イネファ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "em": 120,
              "reactionDmgBonus": {
                "lunarCharged": 30
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "ineffa-e-off",
            "label": "イネファ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 7,
            "hit": {
              "label": "イネファ 追撃",
              "category": "lunar",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 1.45,
              "gauge": 1,
              "icdGroup": "ineffa-off",
              "lunarType": "charged"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発",
        "kind": "burst",
        "duration": 2.1,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "lunar",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 4.5,
            "gauge": 2,
            "icdGroup": "none",
            "lunarType": "charged"
          }
        ]
      }
    ]
  },
  {
    "id": "illuga",
    "name": "イルーガ",
    "enName": "Illuga",
    "element": "geo",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/illuga.webp",
    "energyCost": 60,
    "base": {
      "hp": 11962.41,
      "atk": 191.16,
      "def": 813.57,
      "em": 0
    },
    "ascension": {
      "em": 96
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "silkenmoonsserenade",
    "defaultMains": {
      "sands": "er",
      "goblet": "em",
      "circlet": "cr"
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
        "name": "スキル (岩/月結晶サポート)",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 15,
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
            "label": "スキル",
            "category": "skill",
            "element": "geo",
            "scaleStat": "em",
            "multiplier": 8.6861,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "illuga-e-buff",
            "label": "イルーガ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "defPct": 25,
              "reactionDmgBonus": {
                "lunarCrystallize": 45
              }
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (月結晶加算バフ)",
        "kind": "burst",
        "duration": 1.03,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "geo",
            "scaleStat": "em",
            "multiplier": 14.8896,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "illuga-q-buff",
            "label": "イルーガ Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "em": 120,
              "dmgBonus": {
                "geo": 25
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "escoffier",
    "name": "エスコフィエ",
    "enName": "Escoffier",
    "element": "cryo",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/escoffier.png",
    "energyCost": 60,
    "base": {
      "hp": 13348.04,
      "atk": 346.81,
      "def": 731.66,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "symphonistofscents",
    "defaultArtifactId": "goldentroupe",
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
        "name": "調理モード (氷水耐性-55% + 毎秒氷追撃)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 10,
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
            "label": "調理モード",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.9072,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "escoffier-e-buff",
            "label": "エスコフィエ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "cryo": 55,
                "hydro": 55
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "escoffier-e-off",
            "label": "エスコフィエ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 12,
            "hit": {
              "label": "エスコフィエ 追撃",
              "category": "skill",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 1.65,
              "gauge": 1,
              "icdGroup": "escoffier-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (大回復 + 氷ダメ)",
        "kind": "burst",
        "duration": 1.8,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 10.6704,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "emilie",
    "name": "エミリエ",
    "enName": "Emilie",
    "element": "dendro",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/emilie.png",
    "energyCost": 50,
    "base": {
      "hp": 13568.47,
      "atk": 334.85,
      "def": 730.13,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "lumidouceelegy",
    "defaultArtifactId": "unfinishedreverie",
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
        "name": "ルミドゥースの瓶 (継続草追撃 + 清露コロン)",
        "kind": "skill",
        "duration": 0.57,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 3,
            "element": "dendro",
            "count": 1
          },
          {
            "offset": 6,
            "element": "dendro",
            "count": 1
          },
          {
            "offset": 9,
            "element": "dendro",
            "count": 1
          },
          {
            "offset": 12,
            "element": "dendro",
            "count": 1
          },
          {
            "offset": 15,
            "element": "dendro",
            "count": 1
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "ルミドゥースの瓶",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 0.8474,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "emilie-e-off",
            "label": "エミリエ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 12,
            "hit": {
              "label": "エミリエ 追撃",
              "category": "skill",
              "element": "dendro",
              "scaleStat": "atk",
              "multiplier": 2.1,
              "gauge": 1,
              "icdGroup": "emilie-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "芳香の解釈",
        "kind": "burst",
        "duration": 1.75,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.9096,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "emilie-q-off",
            "label": "エミリエ 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 4,
            "hit": {
              "label": "エミリエ 爆発追撃",
              "category": "burst",
              "element": "dendro",
              "scaleStat": "atk",
              "multiplier": 2.4,
              "gauge": 1,
              "icdGroup": "emilie-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "kinich",
    "name": "キィニチ",
    "enName": "Kinich",
    "element": "dendro",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/kinich.png",
    "energyCost": 70,
    "base": {
      "hp": 12858.21,
      "atk": 332.46,
      "def": 801.6,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "fangofthemountainking",
    "defaultArtifactId": "obsidiancodex",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "懸狩り・宙の遊猟",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "dendro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "懸狩り・宙の遊猟",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.031,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "偉大なる聖龍を崇拝せよ",
        "kind": "burst",
        "duration": 2.1,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.412,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "kinich-q-off",
            "label": "キィニチ 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 5,
            "hit": {
              "label": "キィニチ 爆発追撃",
              "category": "burst",
              "element": "dendro",
              "scaleStat": "atk",
              "multiplier": 1.9,
              "gauge": 1,
              "icdGroup": "kinich-qoff"
            }
          }
        ]
      },
      {
        "id": "e_4cannon",
        "shortLabel": "E 貫鱗砲×4",
        "name": "円軌道射撃 + 廻狩貫鱗砲×4",
        "kind": "normal",
        "duration": 8.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 貫鱗砲×4",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 11.2,
            "gauge": 1,
            "icdGroup": "kinich-main",
            "hits": 4,
            "hitInterval": 1.98
          }
        ]
      }
    ]
  },
  {
    "id": "klee",
    "name": "クレー",
    "enName": "Klee",
    "element": "pyro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/klee.png",
    "energyCost": 60,
    "base": {
      "hp": 10286.57,
      "atk": 310.93,
      "def": 614.84,
      "em": 0
    },
    "ascension": {
      "pyroDmg": 28.8
    },
    "defaultWeaponId": "lostprayertothesacredwinds",
    "defaultArtifactId": "adaycarvedfromrisingwinds",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "2e",
        "shortLabel": "2E",
        "name": "ボンボン爆弾×2",
        "kind": "skill",
        "duration": 1.23,
        "cooldown": 20,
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
            "label": "ボンボン爆弾×2",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.7136,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "ドッカン花火",
        "kind": "burst",
        "duration": 1.68,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 0.7675,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "klee-q-off",
            "label": "クレー 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 8,
            "hit": {
              "label": "クレー 爆発追撃",
              "category": "burst",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 1.3,
              "gauge": 1,
              "icdGroup": "klee-qoff"
            }
          }
        ]
      },
      {
        "id": "n1c_combo",
        "shortLabel": "Q 5(N2C)",
        "name": "ドッカン花火 + 重撃連打",
        "kind": "normal",
        "duration": 8,
        "hits": [
          {
            "offset": 0.35,
            "label": "Q 5(N2C)",
            "category": "charged",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.45,
            "gauge": 1,
            "icdGroup": "klee-main",
            "hits": 10,
            "hitInterval": 0.74
          }
        ]
      }
    ]
  },
  {
    "id": "clorinde",
    "name": "クロリンデ",
    "enName": "Clorinde",
    "element": "electro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/clorinde.png",
    "energyCost": 60,
    "base": {
      "hp": 12956.17,
      "atk": 337.24,
      "def": 783.93,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "absolution",
    "defaultArtifactId": "fragmentofharmonicwhimsy",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cd"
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
        "name": "狩夜の巡礼",
        "kind": "skill",
        "duration": 0.42,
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
            "label": "狩夜の巡礼",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.529,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "消えゆく残光",
        "kind": "burst",
        "duration": 2.12,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.2838,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_6n3e",
        "shortLabel": "E 6(N3E)",
        "name": "夜狩り 貫通射撃+穿夜×6",
        "kind": "normal",
        "duration": 7.6,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 6(N3E)",
            "category": "normal",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.65,
            "gauge": 1,
            "icdGroup": "clorinde-main",
            "hits": 18,
            "hitInterval": 0.39
          }
        ]
      }
    ]
  },
  {
    "id": "columbina",
    "name": "コロンビーナ",
    "enName": "Columbina",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/columbina.png",
    "energyCost": 60,
    "base": {
      "hp": 14695.09,
      "atk": 95.67,
      "def": 514.93,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "nocturnescurtaincall",
    "defaultArtifactId": "silkenmoonsserenade",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "hpPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "引力のさざ波 (継続水 + 引力の干渉 月反応)",
        "kind": "skill",
        "duration": 0.43,
        "cooldown": 17,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 4.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 7.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 10.5,
            "element": "hydro",
            "count": 1
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "引力のさざ波",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.301,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "columbina-e-buff",
            "label": "コロンビーナ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "reactionDmgBonus": {
                "lunarBloom": 40,
                "lunarCharged": 40,
                "lunarCrystallize": 40
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "columbina-e-off",
            "label": "コロンビーナ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 8,
            "hit": {
              "label": "コロンビーナ 追撃",
              "category": "lunar",
              "element": "hydro",
              "scaleStat": "hp",
              "multiplier": 0.14,
              "gauge": 1,
              "icdGroup": "columbina-off",
              "lunarType": "bloom"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (月反応領域強化)",
        "kind": "burst",
        "duration": 2.03,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.5803,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "columbina-q-buff",
            "label": "コロンビーナ Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "all": 25
              },
              "em": 100
            }
          }
        ]
      }
    ]
  },
  {
    "id": "citlali",
    "name": "シトラリ",
    "enName": "Citlali",
    "element": "cryo",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/citlali.png",
    "energyCost": 60,
    "base": {
      "hp": 11633.62,
      "atk": 126.76,
      "def": 763.17,
      "em": 0
    },
    "ascension": {
      "em": 115.2
    },
    "defaultWeaponId": "starcallerswatch",
    "defaultArtifactId": "scrolloftheheroofcindercity",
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
        "name": "霜昼の黒星 (シールド + 炎水耐性-20% + 継続氷)",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 16,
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
            "label": "霜昼の黒星",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "em",
            "multiplier": 1.3133,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "citlali-e-buff",
            "label": "シトラリ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "pyro": 20,
                "hydro": 20
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "citlali-e-off",
            "label": "シトラリ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 8,
            "hit": {
              "label": "シトラリ 追撃",
              "category": "skill",
              "element": "cryo",
              "scaleStat": "em",
              "multiplier": 1.05,
              "gauge": 1,
              "icdGroup": "citlali-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "諸曜の令",
        "kind": "burst",
        "duration": 1.83,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "em",
            "multiplier": 9.6768,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "chevreuse",
    "name": "シュヴルーズ",
    "enName": "Chevreuse",
    "element": "pyro",
    "weaponType": "polearm",
    "rarity": 4,
    "icon": "assets/characters/chevreuse.png",
    "energyCost": 60,
    "base": {
      "hp": 11962.41,
      "atk": 193.28,
      "def": 604.71,
      "em": 0
    },
    "ascension": {
      "hpPct": 24
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "noblesseoblige",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
    "subStatPriority": [
      "hpPct",
      "er",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "he",
        "shortLabel": "hE",
        "name": "長押し射撃 (炎雷耐性-40% + 攻撃+40% + C6炎雷+60%)",
        "kind": "skill",
        "duration": 0.4,
        "cooldown": 15,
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
            "label": "長押し射撃",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "hp",
            "multiplier": 0.5184,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "chevreuse-e-buff",
            "label": "シュヴルーズ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "pyro": 40,
                "electro": 40
              },
              "atkPct": 40,
              "dmgBonus": {
                "pyro": 40,
                "electro": 40
              }
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "円形爆撃戦術",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "hp",
            "multiplier": 0.8836,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "xilonen",
    "name": "シロネン",
    "enName": "Xilonen",
    "element": "geo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/xilonen.webp",
    "energyCost": 60,
    "base": {
      "hp": 12405.11,
      "atk": 275.06,
      "def": 929.95,
      "em": 0
    },
    "ascension": {
      "defPct": 36
    },
    "defaultWeaponId": "peakpatrolsong",
    "defaultArtifactId": "archaicpetra",
    "defaultMains": {
      "sands": "er",
      "goblet": "defPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "defPct",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "e_n2",
        "shortLabel": "E N2",
        "name": "ヨワル・スクラッチ (炎水氷雷岩耐性-36%)",
        "kind": "skill",
        "duration": 0.32,
        "cooldown": 7,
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
            "label": "ヨワル・スクラッチ",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 3.2256,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "xilonen-e-buff",
            "label": "シロネン E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "pyro": 36,
                "hydro": 36,
                "cryo": 36,
                "electro": 36,
                "geo": 36
              }
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "豹霊の律動 (回復)",
        "kind": "burst",
        "duration": 1.53,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 5.063,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "skirk",
    "name": "スカーク",
    "enName": "Skirk",
    "element": "cryo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/skirk.png",
    "energyCost": 0,
    "base": {
      "hp": 12417.35,
      "atk": 358.77,
      "def": 806.21,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "azurelight",
    "defaultArtifactId": "finaleofthedeepgalleries",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "極悪技・閃 (七相一閃起動)",
        "kind": "skill",
        "duration": 0.48,
        "cooldown": 8,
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
            "offset": 0.3,
            "label": "極悪技・閃 起動",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.5,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_3n5",
        "shortLabel": "3N5",
        "name": "七相一閃 強化通常5段×3 (Lv10公式倍率)",
        "kind": "normal",
        "duration": 8.1,
        "hits": [
          {
            "offset": 0.25,
            "label": "閃・1段 (262.6%)",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.626,
            "gauge": 1,
            "icdGroup": "skirk-n",
            "hits": 3,
            "hitInterval": 2.6
          },
          {
            "offset": 0.65,
            "label": "閃・2段 (236.8%)",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.368,
            "gauge": 1,
            "icdGroup": "skirk-n",
            "hits": 3,
            "hitInterval": 2.6
          },
          {
            "offset": 1.15,
            "label": "閃・3段 (149.7%×2)",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.994,
            "gauge": 1,
            "icdGroup": "skirk-n",
            "hits": 3,
            "hitInterval": 2.6
          },
          {
            "offset": 1.65,
            "label": "閃・4段 (159.2%×2)",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.184,
            "gauge": 1,
            "icdGroup": "skirk-n",
            "hits": 3,
            "hitInterval": 2.6
          },
          {
            "offset": 2.2,
            "label": "閃・5段 (388.7%)",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.887,
            "gauge": 1,
            "icdGroup": "skirk-n",
            "hits": 3,
            "hitInterval": 2.6
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "極悪技・滅 (221%×5 + 368.3% Lv10公式)",
        "kind": "burst",
        "duration": 1.68,
        "cooldown": 15,
        "cdGroup": "burst",
        "hits": [
          {
            "offset": 0.6,
            "label": "極悪技・滅 斬撃×5",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.21,
            "gauge": 1,
            "icdGroup": "skirk-q",
            "hits": 5,
            "hitInterval": 0.14
          },
          {
            "offset": 1.4,
            "label": "極悪技・滅 最終斬撃",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 3.683,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "sucrose",
    "name": "スクロース",
    "enName": "Sucrose",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/sucrose.png",
    "energyCost": 80,
    "base": {
      "hp": 9243.68,
      "atk": 169.92,
      "def": 703,
      "em": 0
    },
    "ascension": {
      "anemoDmg": 24
    },
    "defaultWeaponId": "wanderingevenstar",
    "defaultArtifactId": "viridescentvenerer",
    "defaultMains": {
      "sands": "em",
      "goblet": "em",
      "circlet": "em"
    },
    "subStatPriority": [
      "em",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "風霊作成・陸参零捌 (熟知+200 + 拡散)",
        "kind": "skill",
        "duration": 0.93,
        "cooldown": 15,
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
            "label": "風霊作成・陸参零捌",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 3.8016,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "sucrose-e-buff",
            "label": "スクロース E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "em": 200
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "禁・風霊作成・七五同構弐型",
        "kind": "burst",
        "duration": 0.78,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 2.664,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "sucrose-q-off",
            "label": "スクロース 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 4,
            "hit": {
              "label": "スクロース 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "em",
              "multiplier": 2.2,
              "gauge": 1,
              "icdGroup": "sucrose-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "cyno",
    "name": "セノ",
    "enName": "Cyno",
    "element": "electro",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/cyno.webp",
    "energyCost": 80,
    "base": {
      "hp": 12490.83,
      "atk": 318.11,
      "def": 859.24,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "staffofthescarletsands",
    "defaultArtifactId": "thunderingfury",
    "defaultMains": {
      "sands": "em",
      "goblet": "electroDmg",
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
        "name": "秘儀・律淵渡魂",
        "kind": "skill",
        "duration": 0.7,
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
            "label": "秘儀・律淵渡魂",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.3472,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "聖儀・煢狼の行",
        "kind": "burst",
        "duration": 1.38,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.5475,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q_combo",
        "shortLabel": "Q 連撃+3E",
        "name": "聖儀・煢狼の行 冥祭連撃",
        "kind": "normal",
        "duration": 9.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "Q 連撃+3E",
            "category": "normal",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.25,
            "gauge": 1,
            "icdGroup": "cyno-main",
            "hits": 14,
            "hitInterval": 0.64
          }
        ]
      }
    ]
  },
  {
    "id": "danika",
    "name": "ダニカ",
    "enName": "danika",
    "element": "electro",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/danika.webp",
    "energyCost": 60,
    "base": {
      "hp": 13041.9,
      "atk": 337.24,
      "def": 776.24,
      "em": 0
    },
    "ascension": {
      "atkPct": 28.8
    },
    "enablesStellarConduct": true,
    "defaultWeaponId": "vernaltide",
    "defaultArtifactId": "tenacityofthemillelith",
    "defaultMains": {
      "sands": "er",
      "goblet": "atkPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "atkPct",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E sE",
        "name": "塵を払う錨 (シールド + 雷の錨追撃)",
        "kind": "skill",
        "duration": 0.73,
        "cooldown": 18,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "electro",
            "count": 5
          }
        ],
        "buffs": [
          {
            "id": "danika-e-buff",
            "label": "ダニカ: 星電導サポ (耐性-20% / 星電導+40%)",
            "target": "party",
            "startOffset": 0.3,
            "duration": 15,
            "stats": {
              "resShred": {
                "cryo": 20,
                "electro": 20
              },
              "stellarConductDmgBonus": 40
            }
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル初撃 (77.0%)",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.77,
            "gauge": 1,
            "icdGroup": "none"
          },
          {
            "offset": 0.75,
            "label": "掃討の意思 (143.7%)",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.437,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "danika-anchor",
            "label": "雷の錨 連携",
            "startOffset": 1.8,
            "interval": 1.8,
            "count": 7,
            "hit": {
              "label": "雷の錨 追加 (68.5%)",
              "category": "skill",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 0.685,
              "gauge": 1,
              "icdGroup": "danika-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "世を清める儀衛 (攻撃力+400 + 星電導 79.6%+119.3%)",
        "kind": "burst",
        "duration": 1.67,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "danika-q-atk",
            "label": "ダニカQ: チーム攻撃力+400",
            "target": "party",
            "startOffset": 0.4,
            "duration": 15,
            "stats": {
              "atkFlat": 400
            }
          }
        ],
        "hits": [
          {
            "offset": 0.6,
            "label": "1段 雷+星電導 (79.6%)",
            "category": "stellarConduct",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 0.796,
            "gauge": 1,
            "icdGroup": "none",
            "stellarType": "conduct"
          },
          {
            "offset": 1.2,
            "label": "5段 雷+星電導 (119.3%)",
            "category": "stellarConduct",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.193,
            "gauge": 2,
            "icdGroup": "none",
            "stellarType": "conduct"
          }
        ]
      }
    ]
  },
  {
    "id": "chasca",
    "name": "チャスカ",
    "enName": "Chasca",
    "element": "anemo",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/chasca.png",
    "energyCost": 60,
    "base": {
      "hp": 9796.73,
      "atk": 346.81,
      "def": 614.84,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "astralvulturescrimsonplumage",
    "defaultArtifactId": "obsidiancodex",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "cd"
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
        "name": "スピリットレインズ",
        "kind": "skill",
        "duration": 0.6,
        "cooldown": 6.5,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スピリットレインズ",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.08,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "ソウルリーパーの猛襲",
        "kind": "burst",
        "duration": 1.5,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.584,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_4ca",
        "shortLabel": "E 4重撃",
        "name": "シャイニング弾 ×4回射撃",
        "kind": "normal",
        "duration": 8,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 4重撃",
            "category": "charged",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 3.1,
            "gauge": 1,
            "icdGroup": "chasca-main",
            "hits": 12,
            "hitInterval": 0.62
          }
        ]
      }
    ]
  },
  {
    "id": "tighnari",
    "name": "ティナリ",
    "enName": "Tighnari",
    "element": "dendro",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/tighnari.webp",
    "energyCost": 40,
    "base": {
      "hp": 10849.88,
      "atk": 267.88,
      "def": 630.21,
      "em": 0
    },
    "ascension": {
      "dendroDmg": 28.8
    },
    "defaultWeaponId": "hunterspath",
    "defaultArtifactId": "wandererstroupe",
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
        "name": "識果の種 (草粒子3.5)",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 12,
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
            "label": "識果の種",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 2.6928,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "造生・蔓纏の矢",
        "kind": "burst",
        "duration": 1.92,
        "cooldown": 12,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.0012,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_3ca_q",
        "shortLabel": "E 3CA Q",
        "name": "花筐の矢×3 + 造生・蔓纏の矢",
        "kind": "normal",
        "duration": 5.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 3CA Q",
            "category": "charged",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 3.6,
            "gauge": 1,
            "icdGroup": "tighnari-main",
            "hits": 8,
            "hitInterval": 0.61
          }
        ]
      }
    ]
  },
  {
    "id": "durin",
    "name": "ドゥリン",
    "enName": "Durin",
    "element": "pyro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/durin.webp",
    "energyCost": 70,
    "base": {
      "hp": 12429.6,
      "atk": 346.81,
      "def": 822.35,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "athameartis",
    "defaultArtifactId": "adaycarvedfromrisingwinds",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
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
        "name": "元素スキル (炎粒子 + 魔導バフ)",
        "kind": "skill",
        "duration": 0.7,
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
            "label": "元素スキル",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.9008,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "durin-e-buff",
            "label": "ドゥリン E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "pyro": 20,
                "cryo": 20,
                "electro": 20,
                "anemo": 20,
                "geo": 20,
                "dendro": 20
              }
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (継続炎追撃)",
        "kind": "burst",
        "duration": 1.7,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.1413,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "durin-q-off",
            "label": "ドゥリン 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 10,
            "hit": {
              "label": "ドゥリン 爆発追撃",
              "category": "burst",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 1.75,
              "gauge": 1,
              "icdGroup": "durin-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "navia",
    "name": "ナヴィア",
    "enName": "Navia",
    "element": "geo",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/navia.png",
    "energyCost": 60,
    "base": {
      "hp": 12650.03,
      "atk": 351.59,
      "def": 793.15,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "verdict",
    "defaultArtifactId": "nighttimewhispersintheechoingwoods",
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
        "name": "セレモニアル・クリスタルショット",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 9,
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
            "label": "セレモニアル・クリスタルショット",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 7.1064,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "晴天を衝く霰弾のサルート",
        "kind": "burst",
        "duration": 1.55,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.3536,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "navia-q-off",
            "label": "ナヴィア 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 8,
            "hit": {
              "label": "ナヴィア 爆発追撃",
              "category": "burst",
              "element": "geo",
              "scaleStat": "atk",
              "multiplier": 0.85,
              "gauge": 1,
              "icdGroup": "navia-qoff"
            }
          }
        ]
      },
      {
        "id": "2e_n3",
        "shortLabel": "E N3 E N3",
        "name": "満装填セレモニアル砲×2 + 岩通常",
        "kind": "normal",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E N3 E N3",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 6.2,
            "gauge": 1,
            "icdGroup": "navia-main",
            "hits": 4,
            "hitInterval": 1.48
          }
        ]
      }
    ]
  },
  {
    "id": "nilou",
    "name": "ニィロウ",
    "enName": "Nilou",
    "element": "hydro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/nilou.png",
    "energyCost": 70,
    "base": {
      "hp": 15184.93,
      "atk": 229.61,
      "def": 728.59,
      "em": 0
    },
    "ascension": {
      "hpPct": 28.8
    },
    "defaultWeaponId": "keyofkhajnisut",
    "defaultArtifactId": "hp_2_2",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
    "subStatPriority": [
      "hpPct",
      "em",
      "er"
    ],
    "combos": [
      {
        "id": "3e",
        "shortLabel": "3E",
        "name": "七域の舞 (豊穣の核 超強化 + 水輪)",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 18,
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
            "label": "七域の舞",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.0601,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "nilou-e-buff",
            "label": "ニィロウ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "em": 100,
              "reactionDmgBonus": {
                "bloom": 350,
                "lunarBloom": 80
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "nilou-e-off",
            "label": "ニィロウ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 6,
            "hit": {
              "label": "ニィロウ 追撃",
              "category": "skill",
              "element": "hydro",
              "scaleStat": "hp",
              "multiplier": 0.04,
              "gauge": 1,
              "icdGroup": "nilou-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "浮蓮の舞・遠夢聆泉",
        "kind": "burst",
        "duration": 1.78,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.3318,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "nicole",
    "name": "ニコ",
    "enName": "Nicole",
    "element": "pyro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/nicole.webp",
    "energyCost": 60,
    "base": {
      "hp": 10409.02,
      "atk": 342.03,
      "def": 562.58,
      "em": 0
    },
    "ascension": {
      "atkPct": 28.8
    },
    "defaultWeaponId": "angelosheptades",
    "defaultArtifactId": "celestialgift",
    "defaultMains": {
      "sands": "er",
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
        "name": "スキル (シールド + 攻撃力+600 + 魔導バフ)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 16,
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
            "label": "スキル",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.4912,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "nicole-e-buff",
            "label": "ニコ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "atkFlat": 600,
              "dmgBonus": {
                "all": 25
              }
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (追撃強化)",
        "kind": "burst",
        "duration": 1.88,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 5.7024,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "nicole-q-off",
            "label": "ニコ 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 5,
            "hit": {
              "label": "ニコ 爆発追撃",
              "category": "burst",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 1.2,
              "gauge": 1,
              "icdGroup": "nicole-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "neuvillette",
    "name": "ヌヴィレット",
    "enName": "Neuvillette",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/neuvillette.png",
    "energyCost": 70,
    "base": {
      "hp": 14695.09,
      "atk": 208.32,
      "def": 576.42,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "tomeoftheeternalflow",
    "defaultArtifactId": "marechausseehunter",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hydroDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "hpPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "涙よ、私は必ずや償おう",
        "kind": "skill",
        "duration": 0.48,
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
            "label": "涙よ、私は必ずや償おう",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.2316,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "海よ、私は帰ってきた",
        "kind": "burst",
        "duration": 2,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.4006,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "3ca",
        "shortLabel": "3CA",
        "name": "衡平な裁量 重撃ビーム×3",
        "kind": "normal",
        "duration": 9,
        "hits": [
          {
            "offset": 0.35,
            "label": "3CA",
            "category": "charged",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.145,
            "gauge": 1,
            "icdGroup": "neuvillette-main",
            "hits": 24,
            "hitInterval": 0.35
          }
        ]
      }
    ]
  },
  {
    "id": "nefer",
    "name": "ネフェル",
    "enName": "nefer",
    "element": "dendro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/nefer.webp",
    "energyCost": 60,
    "base": {
      "hp": 12703.91,
      "atk": 344.42,
      "def": 799.3,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "reliquaryoftruth",
    "defaultArtifactId": "nightoftheskysunveiling",
    "defaultMains": {
      "sands": "em",
      "goblet": "em",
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
        "name": "盤術・千夜一舞 (ATK137.5%+EM275% Lv10公式)",
        "kind": "skill",
        "duration": 0.7,
        "cooldown": 10,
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
            "label": "千夜一舞",
            "category": "skill",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 1.375,
            "emMultiplier": 2.75,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "mabo",
        "shortLabel": "3幻の戯",
        "name": "幻の戯×3 (虚ろな影 EM 172.8%+172.8%+230.4% 月開花)",
        "kind": "charged",
        "duration": 6.6,
        "hits": [
          {
            "offset": 0.6,
            "label": "虚ろな影 1段 (月開花 172.8%)",
            "category": "lunar",
            "element": "dendro",
            "scaleStat": "em",
            "multiplier": 1.728,
            "gauge": 1,
            "icdGroup": "none",
            "hits": 3,
            "hitInterval": 2,
            "lunarType": "bloom"
          },
          {
            "offset": 1,
            "label": "虚ろな影 2段 (月開花 172.8%)",
            "category": "lunar",
            "element": "dendro",
            "scaleStat": "em",
            "multiplier": 1.728,
            "gauge": 1,
            "icdGroup": "none",
            "hits": 3,
            "hitInterval": 2,
            "lunarType": "bloom"
          },
          {
            "offset": 1.4,
            "label": "虚ろな影 3段 (月開花 230.4%)",
            "category": "lunar",
            "element": "dendro",
            "scaleStat": "em",
            "multiplier": 2.304,
            "gauge": 1,
            "icdGroup": "none",
            "hits": 3,
            "hitInterval": 2,
            "lunarType": "bloom"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "聖約・真眼の幻戯 (ATK1011%+EM2022% Lv10公式)",
        "kind": "burst",
        "duration": 1.6,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.8,
            "label": "真眼の幻戯 1段",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 4.044,
            "emMultiplier": 8.087,
            "gauge": 1,
            "icdGroup": "none"
          },
          {
            "offset": 1.3,
            "label": "真眼の幻戯 2段",
            "category": "burst",
            "element": "dendro",
            "scaleStat": "atk",
            "multiplier": 6.065,
            "emMultiplier": 12.131,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      }
    ]
  },
  {
    "id": "valeriy",
    "name": "バレリー",
    "enName": "Valeriy",
    "element": "electro",
    "weaponType": "sword",
    "rarity": 4,
    "icon": "assets/characters/valeriy.webp",
    "energyCost": 60,
    "base": {
      "hp": 10004.92,
      "atk": 254.88,
      "def": 703,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "enablesStellarConduct": true,
    "defaultWeaponId": "finaleofthedeep",
    "defaultArtifactId": "noblesseoblige",
    "defaultMains": {
      "sands": "er",
      "goblet": "atkPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "スキル (星電導加算サポート)",
        "kind": "skill",
        "duration": 0.52,
        "cooldown": 10,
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
            "label": "スキル",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.988,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "valeriy-e-buff",
            "label": "バレリー E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "stellarConductDmgBonus": 40,
              "atkPct": 25
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (星電導領域)",
        "kind": "burst",
        "duration": 0.93,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "stellarConduct",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 3.4,
            "gauge": 2,
            "icdGroup": "none",
            "stellarType": "conduct"
          }
        ],
        "offFields": [
          {
            "id": "valeriy-q-off",
            "label": "バレリー 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 6,
            "hit": {
              "label": "バレリー 爆発追撃",
              "category": "burst",
              "element": "electro",
              "scaleStat": "atk",
              "multiplier": 1.2,
              "gauge": 1,
              "icdGroup": "valeriy-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "varka",
    "name": "ファルカ",
    "enName": "Varka",
    "element": "anemo",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/varka.webp",
    "energyCost": 60,
    "base": {
      "hp": 12613.29,
      "atk": 352.79,
      "def": 795.45,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "gestofthemightywolf",
    "defaultArtifactId": "adaycarvedfromrisingwinds",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.82,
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
            "label": "元素スキル",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 5.0112,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発",
        "kind": "burst",
        "duration": 2.27,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 6.0653,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_combo",
        "shortLabel": "E 3N4C",
        "name": "北風騎士 強化連撃コンボ",
        "kind": "normal",
        "duration": 8,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 3N4C",
            "category": "normal",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.6,
            "gauge": 1,
            "icdGroup": "varka-main",
            "hits": 12,
            "hitInterval": 0.62
          }
        ]
      }
    ]
  },
  {
    "id": "faruzan",
    "name": "ファルザン",
    "enName": "Faruzan",
    "element": "anemo",
    "weaponType": "bow",
    "rarity": 4,
    "icon": "assets/characters/faruzan.webp",
    "energyCost": 80,
    "base": {
      "hp": 9569.93,
      "atk": 196.47,
      "def": 627.92,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "favoniuswarbow",
    "defaultArtifactId": "tenacityofthemillelith",
    "defaultMains": {
      "sands": "er",
      "goblet": "anemoDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "非想風天 (風粒子2)",
        "kind": "skill",
        "duration": 0.55,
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
            "label": "非想風天",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.6784,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "搏風秘道 (風耐性-30% + 風ダメ+38% + 風会心ダメ+40%)",
        "kind": "burst",
        "duration": 1,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 6.7968,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "faruzan-q-buff",
            "label": "ファルザン Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "resShred": {
                "anemo": 30
              },
              "dmgBonus": {
                "anemo": 38
              },
              "cd": 40
            }
          }
        ],
        "offFields": [
          {
            "id": "faruzan-q-off",
            "label": "ファルザン 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 4,
            "hit": {
              "label": "ファルザン 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "atk",
              "multiplier": 1.8,
              "gauge": 1,
              "icdGroup": "faruzan-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "flins",
    "name": "フリンズ",
    "enName": "Flins",
    "element": "electro",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/flins.png",
    "energyCost": 80,
    "base": {
      "hp": 12490.83,
      "atk": 351.59,
      "def": 808.52,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "bloodsoakedruins",
    "defaultArtifactId": "nightoftheskysunveiling",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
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
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.28,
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
            "label": "元素スキル",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.0485,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (月感電)",
        "kind": "burst",
        "duration": 1.52,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "lunar",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 4.2,
            "gauge": 2,
            "icdGroup": "none",
            "lunarType": "charged"
          }
        ]
      },
      {
        "id": "e_q_combo",
        "shortLabel": "E sQ 連撃",
        "name": "月感電連撃コンボ",
        "kind": "normal",
        "duration": 7.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E sQ 連撃",
            "category": "lunar",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 2.35,
            "gauge": 1,
            "icdGroup": "flins-main",
            "hits": 7,
            "hitInterval": 0.99,
            "lunarType": "charged"
          }
        ]
      }
    ]
  },
  {
    "id": "furina",
    "name": "フリーナ",
    "enName": "Furina",
    "element": "hydro",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/furina.png",
    "energyCost": 60,
    "base": {
      "hp": 15307.39,
      "atk": 243.96,
      "def": 695.54,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "splendoroftranquilwaters",
    "defaultArtifactId": "goldentroupe",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "hpPct",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "サロン・ソリティア (3体継続水追撃)",
        "kind": "skill",
        "duration": 0.88,
        "cooldown": 20,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 4,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 6.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 9,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 11.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 14,
            "element": "hydro",
            "count": 1
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "サロン・ソリティア",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.1416,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "furina-e-off",
            "label": "フリーナ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 14,
            "hit": {
              "label": "フリーナ 追撃",
              "category": "skill",
              "element": "hydro",
              "scaleStat": "hp",
              "multiplier": 0.175,
              "gauge": 1,
              "icdGroup": "furina-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "万民のカルナバル (チーム全ダメ+75%)",
        "kind": "burst",
        "duration": 1.85,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.2053,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "furina-q-buff",
            "label": "フリーナ Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "all": 75
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "prune",
    "name": "プルーネ",
    "enName": "Prune",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 4,
    "icon": "assets/characters/prune.webp",
    "energyCost": 70,
    "base": {
      "hp": 9678.67,
      "atk": 220.89,
      "def": 580.14,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "oathsworneye",
    "defaultArtifactId": "viridescentvenerer",
    "defaultMains": {
      "sands": "er",
      "goblet": "atkPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "スキル (風/物理サポート + 耐性ダウン)",
        "kind": "skill",
        "duration": 0.45,
        "cooldown": 15,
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
            "label": "スキル",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 3.0139,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "prune-e-buff",
            "label": "プルーネ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "atkPct": 30,
              "dmgBonus": {
                "anemo": 35
              },
              "resShred": {
                "anemo": 30
              }
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発",
        "kind": "burst",
        "duration": 1.18,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.7453,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "prune-q-off",
            "label": "プルーネ 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 6,
            "hit": {
              "label": "プルーネ 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "atk",
              "multiplier": 1.1,
              "gauge": 1,
              "icdGroup": "prune-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "mavuika",
    "name": "マーヴィカ",
    "enName": "Mavuika",
    "element": "pyro",
    "weaponType": "claymore",
    "rarity": 5,
    "icon": "assets/characters/mavuika.png",
    "energyCost": 0,
    "base": {
      "hp": 12552.06,
      "atk": 358.77,
      "def": 791.61,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "athousandblazingsuns",
    "defaultArtifactId": "obsidiancodex",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cd"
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
        "name": "名を称える刻 (焚曜の輪 230.4% 2秒毎)",
        "kind": "skill",
        "duration": 0.4,
        "cooldown": 15,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル初撃 (133.9%)",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.339,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "mavuika-ring",
            "label": "焚曜の輪",
            "startOffset": 2,
            "interval": 2,
            "count": 6,
            "hit": {
              "label": "焚曜の輪 (230.4%)",
              "category": "skill",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 2.304,
              "gauge": 1,
              "icdGroup": "none"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "天を焦がす刻・墜陽斬 (800.6% + 戦意200加算)",
        "kind": "burst",
        "duration": 1.93,
        "cooldown": 18,
        "cdGroup": "burst",
        "buffs": [
          {
            "id": "mavuika-q-buff",
            "label": "マーヴィカQ: チーム全ダメ+40%",
            "target": "party",
            "startOffset": 0.6,
            "duration": 16,
            "stats": {
              "dmgBonus": {
                "all": 40
              }
            }
          }
        ],
        "hits": [
          {
            "offset": 1.2,
            "label": "墜陽斬 (戦意200: 1380.6%)",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 13.806000000000001,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q_c8",
        "shortLabel": "C8",
        "name": "双駆輪 重撃連打×8 (戦意200加算 Lv10公式)",
        "kind": "charged",
        "duration": 6.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "双駆輪 回転重撃",
            "category": "charged",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.955,
            "gauge": 1,
            "icdGroup": "mavuika-ca",
            "hits": 8,
            "hitInterval": 0.72
          }
        ]
      }
    ]
  },
  {
    "id": "mualani",
    "name": "ムアラニ",
    "enName": "Mualani",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/mualani.png",
    "energyCost": 60,
    "base": {
      "hp": 15184.93,
      "atk": 181.78,
      "def": 570.27,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "surfsup",
    "defaultArtifactId": "obsidiancodex",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hydroDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "hpPct",
      "em"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "スキル起動",
        "kind": "skill",
        "duration": 1.08,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "スキル起動",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.1562,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "爆瀑ロケット",
        "kind": "burst",
        "duration": 1.8,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 1.0519,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_3bite",
        "shortLabel": "E 3噛み",
        "name": "ザブザブサメくん 3層噛み×3",
        "kind": "normal",
        "duration": 7.2,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 3噛み",
            "category": "normal",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.72,
            "gauge": 1,
            "icdGroup": "mualani-main",
            "hits": 3,
            "hitInterval": 2.2
          }
        ]
      }
    ]
  },
  {
    "id": "mona",
    "name": "モナ",
    "enName": "Mona",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/mona.png",
    "energyCost": 60,
    "base": {
      "hp": 10409.02,
      "atk": 287.01,
      "def": 653.27,
      "em": 0
    },
    "ascension": {
      "er": 32
    },
    "defaultWeaponId": "prototypeamber",
    "defaultArtifactId": "celestialgift",
    "defaultMains": {
      "sands": "er",
      "goblet": "hydroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "er",
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "水中幻願 (継続水付着)",
        "kind": "skill",
        "duration": 0.72,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "hydro",
            "count": 3.3
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "水中幻願",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 0.576,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "mona-e-off",
            "label": "モナ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 4,
            "hit": {
              "label": "モナ 追撃",
              "category": "skill",
              "element": "hydro",
              "scaleStat": "atk",
              "multiplier": 0.8,
              "gauge": 1,
              "icdGroup": "mona-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "星命定軌 (星異ダメバフ+60%)",
        "kind": "burst",
        "duration": 2.12,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "atk",
            "multiplier": 7.9,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "mona-q-buff",
            "label": "モナ Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "all": 60
              },
              "cr": 15
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lauma",
    "name": "ラウマ",
    "enName": "Lauma",
    "element": "dendro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/lauma.png",
    "energyCost": 60,
    "base": {
      "hp": 10653.94,
      "atk": 254.96,
      "def": 668.64,
      "em": 0
    },
    "ascension": {
      "em": 115.2
    },
    "defaultWeaponId": "etherlightspindlelute",
    "defaultArtifactId": "deepwoodmemories",
    "defaultMains": {
      "sands": "em",
      "goblet": "em",
      "circlet": "cr"
    },
    "subStatPriority": [
      "em",
      "er",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "he",
        "shortLabel": "hE",
        "name": "スキル長押し (月開花大ダメ + 草水耐性-25%)",
        "kind": "skill",
        "duration": 0.6,
        "cooldown": 12,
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
            "label": "スキル長押し",
            "category": "lunar",
            "element": "dendro",
            "scaleStat": "em",
            "multiplier": 4.2,
            "gauge": 1,
            "icdGroup": "none",
            "lunarType": "bloom"
          }
        ],
        "buffs": [
          {
            "id": "lauma-e-buff",
            "label": "ラウマ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "dendro": 25,
                "hydro": 25
              },
              "reactionDmgBonus": {
                "lunarBloom": 35,
                "bloom": 35
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "lauma-e-off",
            "label": "ラウマ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 6,
            "hit": {
              "label": "ラウマ 追撃",
              "category": "skill",
              "element": "dendro",
              "scaleStat": "em",
              "multiplier": 1.2,
              "gauge": 1,
              "icdGroup": "lauma-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (開花・月開花バフ)",
        "kind": "burst",
        "duration": 1.82,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "lunar",
            "element": "dendro",
            "scaleStat": "em",
            "multiplier": 2.8,
            "gauge": 2,
            "icdGroup": "none",
            "lunarType": "bloom"
          }
        ],
        "buffs": [
          {
            "id": "lauma-q-buff",
            "label": "ラウマ Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "em": 120,
              "reactionDmgBonus": {
                "lunarBloom": 25
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "lyney",
    "name": "リネ",
    "enName": "Lyney",
    "element": "pyro",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/lyney.png",
    "energyCost": 60,
    "base": {
      "hp": 11021.32,
      "atk": 318.11,
      "def": 537.99,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "thefirstgreatmagic",
    "defaultArtifactId": "marechausseehunter",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "ビウィルダー・ライト",
        "kind": "skill",
        "duration": 0.68,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "ビウィルダー・ライト",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 3.0096,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "大魔術・ミラクルパレード",
        "kind": "burst",
        "duration": 1.8,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.772,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "4ca_q_e",
        "shortLabel": "4CA Q E",
        "name": "プロップアロー×4 + 爆発 + 集約E",
        "kind": "normal",
        "duration": 9,
        "hits": [
          {
            "offset": 0.35,
            "label": "4CA Q E",
            "category": "charged",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 4.6,
            "gauge": 1,
            "icdGroup": "lyney-main",
            "hits": 6,
            "hitInterval": 1.4
          }
        ]
      }
    ]
  },
  {
    "id": "linnea",
    "name": "リンネア",
    "enName": "Linnea",
    "element": "geo",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/linnea.webp",
    "energyCost": 60,
    "base": {
      "hp": 9894.7,
      "atk": 143.51,
      "def": 906.89,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "goldenfrostboundoath",
    "defaultArtifactId": "aubadeofmorningstarandmoon",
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
        "name": "スキル (岩耐性ダウン + 月結晶追撃)",
        "kind": "skill",
        "duration": 0.33,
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
            "label": "スキル",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.728,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "linnea-e-buff",
            "label": "リンネア E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "resShred": {
                "geo": 30
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "linnea-e-off",
            "label": "リンネア 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 6,
            "hit": {
              "label": "リンネア 追撃",
              "category": "lunar",
              "element": "geo",
              "scaleStat": "def",
              "multiplier": 1.5,
              "gauge": 1,
              "icdGroup": "linnea-off",
              "lunarType": "crystallize"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発",
        "kind": "burst",
        "duration": 1.8,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "lunar",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 4,
            "gauge": 2,
            "icdGroup": "none",
            "lunarType": "crystallize"
          }
        ]
      }
    ]
  },
  {
    "id": "lohen",
    "name": "ローエン",
    "enName": "Lohen",
    "element": "cryo",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/lohen.webp",
    "energyCost": 60,
    "base": {
      "hp": 12858.21,
      "atk": 344.42,
      "def": 783.93,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "disasterandremorse",
    "defaultArtifactId": "adaycarvedfromrisingwinds",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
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
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 18,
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
            "label": "元素スキル",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.6009,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発",
        "kind": "burst",
        "duration": 2.15,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.1384,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_combo",
        "shortLabel": "E 連撃",
        "name": "溶解アタッカー強化コンボ",
        "kind": "normal",
        "duration": 7.8,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 連撃",
            "category": "normal",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.55,
            "gauge": 1,
            "icdGroup": "lohen-main",
            "hits": 10,
            "hitInterval": 0.72
          }
        ]
      }
    ]
  },
  {
    "id": "varesa",
    "name": "ヴァレサ",
    "enName": "Varesa",
    "element": "electro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/varesa.png",
    "energyCost": 70,
    "base": {
      "hp": 12699.01,
      "atk": 356.38,
      "def": 781.62,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "vividnotions",
    "defaultArtifactId": "longnightsoath",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cd"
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
        "name": "突進スキル",
        "kind": "skill",
        "duration": 0.35,
        "cooldown": 9,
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
            "label": "突進スキル",
            "category": "skill",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 1.3406,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発",
        "kind": "burst",
        "duration": 1.5,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 6.2122,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "plunge_combo",
        "shortLabel": "E 落下×6 sQ",
        "name": "落下攻撃連打 + 特殊爆発",
        "kind": "normal",
        "duration": 8.2,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 落下×6 sQ",
            "category": "plunge",
            "element": "electro",
            "scaleStat": "atk",
            "multiplier": 4.1,
            "gauge": 1,
            "icdGroup": "varesa-main",
            "hits": 7,
            "hitInterval": 1.09
          }
        ]
      }
    ]
  },
  {
    "id": "vodyanitsa",
    "name": "ヴォジャニーツァ",
    "enName": "Vodyanitsa",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/vodyanitsa.webp",
    "energyCost": 60,
    "base": {
      "hp": 14817.55,
      "atk": 107.63,
      "def": 484.19,
      "em": 0
    },
    "ascension": {
      "hpPct": 28.8
    },
    "defaultWeaponId": "hymnofthemaelstrom",
    "defaultArtifactId": "tenacityofthemillelith",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "hpPct"
    },
    "subStatPriority": [
      "hpPct",
      "er",
      "cr",
      "cd"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "マイク召喚 (先唱/コーラスバフ + 水追撃)",
        "kind": "skill",
        "duration": 0.93,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 1.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 4.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 7.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 10.5,
            "element": "hydro",
            "count": 1
          },
          {
            "offset": 13.5,
            "element": "hydro",
            "count": 1
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "マイク召喚",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.0589,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "vodyanitsa-e-buff",
            "label": "ヴォジャニーツァ E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "atkPct": 30,
              "dmgBonus": {
                "all": 35
              },
              "stellarDmgBonus": 30
            }
          }
        ],
        "offFields": [
          {
            "id": "vodyanitsa-e-off",
            "label": "ヴォジャニーツァ 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 6,
            "hit": {
              "label": "ヴォジャニーツァ 追撃",
              "category": "skill",
              "element": "hydro",
              "scaleStat": "hp",
              "multiplier": 0.08,
              "gauge": 1,
              "icdGroup": "vodyanitsa-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (全体回復 + コーラス強化)",
        "kind": "burst",
        "duration": 1.65,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.8222,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "vodyanitsa-q-buff",
            "label": "ヴォジャニーツァ Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "all": 25
              }
            }
          }
        ]
      }
    ]
  },
  {
    "id": "gaming",
    "name": "嘉明",
    "enName": "Gaming",
    "element": "pyro",
    "weaponType": "claymore",
    "rarity": 4,
    "icon": "assets/characters/gaming.png",
    "energyCost": 60,
    "base": {
      "hp": 11418.66,
      "atk": 301.6,
      "def": 703,
      "em": 0
    },
    "ascension": {
      "atkPct": 24
    },
    "defaultWeaponId": "fruitfulhook",
    "defaultArtifactId": "crimsonwitchofflames",
    "defaultMains": {
      "sands": "em",
      "goblet": "pyroDmg",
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
        "shortLabel": "E落下",
        "name": "瑞獣登楼・踏み雲献瑞",
        "kind": "skill",
        "duration": 1.05,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "瑞獣登楼・踏み雲献瑞",
            "category": "skill",
            "element": "pyro",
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
        "name": "璨焔金猊の舞",
        "kind": "burst",
        "duration": 1.28,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 6.6672,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q_6e",
        "shortLabel": "Q 6(E落下)",
        "name": "猊獣・瑞獅子 6連落下溶解",
        "kind": "normal",
        "duration": 9,
        "hits": [
          {
            "offset": 0.35,
            "label": "Q 6(E落下)",
            "category": "plunge",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 4.5,
            "gauge": 1,
            "icdGroup": "gaming-main",
            "hits": 6,
            "hitInterval": 1.4
          }
        ],
        "particles": [
          {
            "offset": 1,
            "element": "pyro",
            "count": 2
          },
          {
            "offset": 2.5,
            "element": "pyro",
            "count": 2
          },
          {
            "offset": 4,
            "element": "pyro",
            "count": 2
          },
          {
            "offset": 5.5,
            "element": "pyro",
            "count": 2
          },
          {
            "offset": 7,
            "element": "pyro",
            "count": 2
          }
        ],
        "flatEnergy": [
          {
            "offset": 4,
            "amount": 12,
            "target": "self"
          }
        ]
      }
    ]
  },
  {
    "id": "mizuki",
    "name": "夢見月瑞希",
    "enName": "Yumemizuki Mizuki",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/mizuki.png",
    "energyCost": 60,
    "base": {
      "hp": 12735.75,
      "atk": 215.26,
      "def": 757.03,
      "em": 0
    },
    "ascension": {
      "em": 115.2
    },
    "enablesStellarSwirl": true,
    "defaultWeaponId": "sunnymorningsleepin",
    "defaultArtifactId": "scarletproof",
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
        "name": "スキル起動",
        "kind": "skill",
        "duration": 0.5,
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
            "label": "スキル起動",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 1.0394,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (継続回復+風ダメ)",
        "kind": "burst",
        "duration": 1.57,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 1.6934,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "mizuki-q-off",
            "label": "夢見月瑞希 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 5,
            "hit": {
              "label": "夢見月瑞希 爆発追撃",
              "category": "burst",
              "element": "anemo",
              "scaleStat": "em",
              "multiplier": 1.6,
              "gauge": 1,
              "icdGroup": "mizuki-qoff"
            }
          }
        ]
      },
      {
        "id": "e_float",
        "shortLabel": "E 浮遊拡散",
        "name": "夢浮状態 継続風＆星拡散",
        "kind": "normal",
        "duration": 7,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 浮遊拡散",
            "category": "stellarSwirl",
            "element": "anemo",
            "scaleStat": "em",
            "multiplier": 2.4,
            "gauge": 1,
            "icdGroup": "mizuki-main",
            "hits": 8,
            "hitInterval": 0.8,
            "stellarType": "swirl"
          }
        ]
      }
    ]
  },
  {
    "id": "yoimiya",
    "name": "宵宮",
    "enName": "Yoimiya",
    "element": "pyro",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/yoimiya.png",
    "energyCost": 60,
    "base": {
      "hp": 10164.11,
      "atk": 322.89,
      "def": 614.84,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "thunderingpulse",
    "defaultArtifactId": "shimenawasreminiscence",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "pyroDmg",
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
        "name": "スキル起動",
        "kind": "skill",
        "duration": 0.52,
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
            "label": "スキル起動",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 1.6174,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "琉金の雲間草",
        "kind": "burst",
        "duration": 1.82,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.2896,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "yoimiya-q-off",
            "label": "宵宮 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 5,
            "hit": {
              "label": "宵宮 爆発追撃",
              "category": "burst",
              "element": "pyro",
              "scaleStat": "atk",
              "multiplier": 2.1,
              "gauge": 1,
              "icdGroup": "yoimiya-qoff"
            }
          }
        ]
      },
      {
        "id": "e_3n5",
        "shortLabel": "E 3N5",
        "name": "焔硝の庭火舞い 通常5段×3",
        "kind": "normal",
        "duration": 8.2,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 3N5",
            "category": "normal",
            "element": "pyro",
            "scaleStat": "atk",
            "multiplier": 2.1,
            "gauge": 1,
            "icdGroup": "yoimiya-main",
            "hits": 15,
            "hitInterval": 0.51
          }
        ]
      }
    ]
  },
  {
    "id": "wanderer",
    "name": "放浪者",
    "enName": "Wanderer",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/wanderer.png",
    "energyCost": 60,
    "base": {
      "hp": 10164.11,
      "atk": 327.67,
      "def": 607.16,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "tulaytullahsremembrance",
    "defaultArtifactId": "desertpavilionchronicle",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "浮遊起動",
        "kind": "skill",
        "duration": 0.6,
        "cooldown": 6,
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
            "label": "浮遊起動",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.7136,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "狂言・式楽伍番",
        "kind": "burst",
        "duration": 1.6,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.6496,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_6n3",
        "shortLabel": "E 6N3",
        "name": "羽画・風姿華歌 浮遊連撃",
        "kind": "normal",
        "duration": 8.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 6N3",
            "category": "normal",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 2.05,
            "gauge": 1,
            "icdGroup": "wanderer-main",
            "hits": 15,
            "hitInterval": 0.53
          }
        ]
      }
    ]
  },
  {
    "id": "aethercryo",
    "name": "氷主人公",
    "enName": "Aether (Cryo)",
    "element": "cryo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/aethercryo.png",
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
    "enablesStellarConduct": true,
    "enablesStellarSwirl": true,
    "defaultWeaponId": "exaiphanesblade",
    "defaultArtifactId": "disenchantmentindeepshadow",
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
        "name": "氷主人公スキル (星反応サポート)",
        "kind": "skill",
        "duration": 0.8,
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
            "label": "氷主人公スキル",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.6502,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "aethercryo-e-buff",
            "label": "氷主人公 E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "stellarDmgBonus": 25,
              "cr": 10
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "氷主人公爆発 (継続氷付着)",
        "kind": "burst",
        "duration": 1.4,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 0.9924,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "aethercryo-q-off",
            "label": "氷主人公 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 8,
            "hit": {
              "label": "氷主人公 爆発追撃",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 1.15,
              "gauge": 1,
              "icdGroup": "aethercryo-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "kokomi",
    "name": "珊瑚宮心海",
    "enName": "Sangonomiya Kokomi",
    "element": "hydro",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/kokomi.png",
    "energyCost": 70,
    "base": {
      "hp": 13470.5,
      "atk": 234.39,
      "def": 657.11,
      "em": 0
    },
    "ascension": {
      "hydroDmg": 28.8
    },
    "defaultWeaponId": "nightweaverslookingglass",
    "defaultArtifactId": "flowerofparadiselost",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "hydroDmg",
      "circlet": "heal"
    },
    "subStatPriority": [
      "hpPct",
      "em",
      "er"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "海月の誓い (継続水付着)",
        "kind": "skill",
        "duration": 1.02,
        "cooldown": 20,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 2,
            "element": "hydro",
            "count": 0.67
          },
          {
            "offset": 4,
            "element": "hydro",
            "count": 0.67
          },
          {
            "offset": 6,
            "element": "hydro",
            "count": 0.67
          },
          {
            "offset": 8,
            "element": "hydro",
            "count": 0.67
          },
          {
            "offset": 10,
            "element": "hydro",
            "count": 0.67
          },
          {
            "offset": 12,
            "element": "hydro",
            "count": 0.67
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "海月の誓い",
            "category": "skill",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 1.9654,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "kokomi-e-off",
            "label": "珊瑚宮心海 追撃",
            "startOffset": 1.5,
            "interval": 1.3,
            "count": 6,
            "hit": {
              "label": "珊瑚宮心海 追撃",
              "category": "skill",
              "element": "hydro",
              "scaleStat": "hp",
              "multiplier": 0.15,
              "gauge": 1,
              "icdGroup": "kokomi-off"
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "海人の羽衣",
        "kind": "burst",
        "duration": 1.27,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.1875,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q_3n3",
        "shortLabel": "Q 3N3",
        "name": "海人の羽衣 強化通常連撃 (開花ドライバ)",
        "kind": "normal",
        "duration": 7.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "Q 3N3",
            "category": "normal",
            "element": "hydro",
            "scaleStat": "hp",
            "multiplier": 0.14,
            "gauge": 1,
            "icdGroup": "kokomi-main",
            "hits": 9,
            "hitInterval": 0.77
          }
        ]
      }
    ]
  },
  {
    "id": "ganyu",
    "name": "甘雨",
    "enName": "Ganyu",
    "element": "cryo",
    "weaponType": "bow",
    "rarity": 5,
    "icon": "assets/characters/ganyu.png",
    "energyCost": 60,
    "base": {
      "hp": 9796.73,
      "atk": 334.85,
      "def": 630.21,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "amosbow",
    "defaultArtifactId": "unfinishedreverie",
    "defaultMains": {
      "sands": "em",
      "goblet": "cryoDmg",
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
        "name": "山沢麟跡",
        "kind": "skill",
        "duration": 0.45,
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
            "label": "山沢麟跡",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.376,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "降衆天華",
        "kind": "burst",
        "duration": 2.03,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.2649,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "ganyu-q-off",
            "label": "甘雨 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 10,
            "hit": {
              "label": "甘雨 爆発追撃",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 1.26,
              "gauge": 1,
              "icdGroup": "ganyu-qoff"
            }
          }
        ]
      },
      {
        "id": "5ca",
        "shortLabel": "5CA",
        "name": "霜華の矢 ×5 (溶解)",
        "kind": "normal",
        "duration": 8.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "5CA",
            "category": "charged",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 6.2,
            "gauge": 1,
            "icdGroup": "ganyu-main",
            "hits": 5,
            "hitInterval": 1.58
          }
        ]
      }
    ]
  },
  {
    "id": "shenhe",
    "name": "申鶴",
    "enName": "Shenhe",
    "element": "cryo",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/shenhe.png",
    "energyCost": 80,
    "base": {
      "hp": 12992.91,
      "atk": 303.76,
      "def": 830.04,
      "em": 0
    },
    "ascension": {
      "atkPct": 28.8
    },
    "defaultWeaponId": "favoniuslance",
    "defaultArtifactId": "noblesseoblige",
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
        "name": "仰霊威召将役呪 (氷ダメ+15% + 氷翎バフ)",
        "kind": "skill",
        "duration": 0.45,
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
            "label": "仰霊威召将役呪",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.5056,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "shenhe-e-buff",
            "label": "申鶴 E バフ",
            "target": "party",
            "startOffset": 0.25,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "cryo": 30,
                "skill": 15,
                "burst": 15
              },
              "atkPct": 20
            }
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "神女遣霊真訣 (氷・物理耐性-15% + 氷ダメ+15%)",
        "kind": "burst",
        "duration": 1.63,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 1.8144,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "shenhe-q-buff",
            "label": "申鶴 Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "resShred": {
                "cryo": 15,
                "physical": 15
              },
              "dmgBonus": {
                "cryo": 15
              }
            }
          }
        ],
        "offFields": [
          {
            "id": "shenhe-q-off",
            "label": "申鶴 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 6,
            "hit": {
              "label": "申鶴 爆発追撃",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 0.6,
              "gauge": 1,
              "icdGroup": "shenhe-qoff"
            }
          }
        ]
      }
    ]
  },
  {
    "id": "ayaka",
    "name": "神里綾華",
    "enName": "Kamisato Ayaka",
    "element": "cryo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/ayaka.png",
    "energyCost": 60,
    "base": {
      "hp": 12858.21,
      "atk": 342.03,
      "def": 783.93,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "mistsplitterreforged",
    "defaultArtifactId": "blizzardstrayer",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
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
        "name": "神里流・氷華 (氷粒子4.5)",
        "kind": "skill",
        "duration": 0.8,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "cryo",
            "count": 4.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "神里流・氷華",
            "category": "skill",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 4.3056,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "神里流・霜滅 (20ヒット)",
        "kind": "burst",
        "duration": 2.05,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.02,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "offFields": [
          {
            "id": "ayaka-q-off",
            "label": "神里綾華 爆発追撃",
            "startOffset": 1.6,
            "interval": 1.1,
            "count": 19,
            "hit": {
              "label": "神里綾華 爆発追撃",
              "category": "burst",
              "element": "cryo",
              "scaleStat": "atk",
              "multiplier": 2.02,
              "gauge": 1,
              "icdGroup": "ayaka-qoff"
            }
          }
        ]
      },
      {
        "id": "2n2c",
        "shortLabel": "2(N2C)",
        "name": "氷付与 通常2+重撃 ×2",
        "kind": "normal",
        "duration": 4.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "2(N2C)",
            "category": "charged",
            "element": "cryo",
            "scaleStat": "atk",
            "multiplier": 2.1,
            "gauge": 1,
            "icdGroup": "ayaka-main",
            "hits": 8,
            "hitInterval": 0.49
          }
        ]
      }
    ]
  },
  {
    "id": "hutao",
    "name": "胡桃",
    "enName": "Hu Tao",
    "element": "pyro",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/hutao.png",
    "energyCost": 60,
    "base": {
      "hp": 15552.31,
      "atk": 106.43,
      "def": 876.15,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "staffofhoma",
    "defaultArtifactId": "shimenawasreminiscence",
    "defaultMains": {
      "sands": "hpPct",
      "goblet": "pyroDmg",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "hpPct",
      "em"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "蝶引来生",
        "kind": "skill",
        "duration": 0.87,
        "cooldown": 16,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "pyro",
            "count": 2.5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "蝶引来生",
            "category": "skill",
            "element": "pyro",
            "scaleStat": "hp",
            "multiplier": 1.152,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "安神秘法",
        "kind": "burst",
        "duration": 1.58,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "pyro",
            "scaleStat": "hp",
            "multiplier": 0.62,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "e_9n1cd",
        "shortLabel": "E 9(N1C)",
        "name": "蝶引来生 9連重撃蒸発",
        "kind": "normal",
        "duration": 8.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 9(N1C)",
            "category": "charged",
            "element": "pyro",
            "scaleStat": "hp",
            "multiplier": 0.34,
            "gauge": 1,
            "icdGroup": "hutao-main",
            "hits": 14,
            "hitInterval": 0.56
          }
        ]
      }
    ]
  },
  {
    "id": "zibai",
    "name": "茲白",
    "enName": "Zibai",
    "element": "geo",
    "weaponType": "sword",
    "rarity": 5,
    "icon": "assets/characters/zibai.webp",
    "energyCost": 60,
    "base": {
      "hp": 12919.44,
      "atk": 224.83,
      "def": 956.85,
      "em": 0
    },
    "ascension": {
      "cd": 38.4
    },
    "defaultWeaponId": "lightbearingmoonshard",
    "defaultArtifactId": "nightoftheskysunveiling",
    "defaultMains": {
      "sands": "defPct",
      "goblet": "defPct",
      "circlet": "cr"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "defPct",
      "em"
    ],
    "combos": [
      {
        "id": "e",
        "shortLabel": "E",
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.87,
        "cooldown": 18,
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
            "label": "元素スキル",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.0184,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "元素爆発 (月結晶)",
        "kind": "burst",
        "duration": 1.6,
        "cooldown": 15,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "lunar",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 5.2,
            "gauge": 2,
            "icdGroup": "none",
            "lunarType": "crystallize"
          }
        ]
      },
      {
        "id": "e_combo",
        "shortLabel": "E 連撃",
        "name": "月結晶連撃コンボ",
        "kind": "normal",
        "duration": 7.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "E 連撃",
            "category": "lunar",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 2.8,
            "gauge": 1,
            "icdGroup": "zibai-main",
            "hits": 7,
            "hitInterval": 0.99,
            "lunarType": "crystallize"
          }
        ]
      }
    ]
  },
  {
    "id": "xianyun",
    "name": "閑雲",
    "enName": "Xianyun",
    "element": "anemo",
    "weaponType": "catalyst",
    "rarity": 5,
    "icon": "assets/characters/xianyun.png",
    "energyCost": 70,
    "base": {
      "hp": 10409.02,
      "atk": 334.85,
      "def": 572.57,
      "em": 0
    },
    "ascension": {
      "atkPct": 28.8
    },
    "defaultWeaponId": "cranesechoingcall",
    "defaultArtifactId": "viridescentvenerer",
    "defaultMains": {
      "sands": "er",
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
        "id": "ep",
        "shortLabel": "EP",
        "name": "朝翔の鶴雲 (風粒子5 + 拡散)",
        "kind": "skill",
        "duration": 1.5,
        "cooldown": 12,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 5
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "朝翔の鶴雲",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.4464,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "夕集の竹星 (落下攻撃超強化バフ)",
        "kind": "burst",
        "duration": 1.65,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.944,
            "gauge": 2,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "xianyun-q-buff",
            "label": "閑雲 Q バフ",
            "target": "party",
            "startOffset": 0.5,
            "duration": 15,
            "stats": {
              "dmgBonus": {
                "plunge": 85
              },
              "atkPct": 20
            }
          }
        ]
      }
    ]
  },
  {
    "id": "xiao",
    "name": "魈",
    "enName": "Xiao",
    "element": "anemo",
    "weaponType": "polearm",
    "rarity": 5,
    "icon": "assets/characters/xiao.png",
    "energyCost": 70,
    "base": {
      "hp": 12735.75,
      "atk": 349.2,
      "def": 799.3,
      "em": 0
    },
    "ascension": {
      "cr": 19.2
    },
    "defaultWeaponId": "primordialjadewingedspear",
    "defaultArtifactId": "longnightsoath",
    "defaultMains": {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
    "subStatPriority": [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
    "combos": [
      {
        "id": "2e",
        "shortLabel": "2E",
        "name": "風輪両立×2",
        "kind": "skill",
        "duration": 0.58,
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
            "label": "風輪両立×2",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.5504,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q",
        "shortLabel": "Q",
        "name": "靖妖儺舞",
        "kind": "burst",
        "duration": 1.1,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": [
          {
            "offset": 0.85,
            "label": "元素爆発",
            "category": "burst",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 0.5,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
      {
        "id": "q_10p",
        "shortLabel": "Q 10落下",
        "name": "靖妖儺舞 落下攻撃×10",
        "kind": "normal",
        "duration": 10.5,
        "hits": [
          {
            "offset": 0.35,
            "label": "Q 10落下",
            "category": "plunge",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 4.04,
            "gauge": 1,
            "icdGroup": "xiao-main",
            "hits": 10,
            "hitInterval": 0.99
          }
        ]
      }
    ]
  }
];
