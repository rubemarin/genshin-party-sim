import type { CharacterDef } from "../../../types/sim";

export const cyno: CharacterDef = {
  id: "cyno",
  name: "セノ",
  enName: "Cyno",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/cyno.webp",
  energyCost: 80,
  base: {
      "hp": 12490.83,
      "atk": 318.11,
      "def": 859.24,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "staffofthescarletsands",
  defaultArtifactId: "thunderingfury",
  defaultMains: {
      "sands": "em",
      "goblet": "electroDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "em",
      "atkPct"
    ],
  passive: ({ stats, slot }) => ({
    em: 100, // Q中熟知+100
    dmgBonus: slot.constellation >= 2 ? { electro: 50 } : {}, // C2: 通常命中で雷ダメ+10%×5層(+50%)
    flatDmg: { normal: stats.em * 1.5, skill: stats.em * 2.5 }, // A4: 通常+150%EM, 渡荒+250%EM
  }),
  combos: [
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
        id: "q_combo",
        shortLabel: "Q 連撃",
        name: "聖儀・煢狼の行進 (本家14.1s: 通常連撃×24 + 強化E×4 + 渡荒の雷×12 + 雷粒子6.5)",
        kind: "burst",
        duration: 14.42,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 2.5, element: "electro", count: 1.5 },
          { offset: 5.8, element: "electro", count: 1.5 },
          { offset: 9.1, element: "electro", count: 1.5 },
          { offset: 12.4, element: "electro", count: 2.0 },
        ],
        hits: [
          { offset: 1.1, label: "冥祭通常", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.48, gauge: 1, icdGroup: "cyno-na", hits: 24, hitInterval: 0.50 },
          { offset: 2.5, label: "秘儀・冥途渡し (末路)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.82, customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 3.3 },
          { offset: 2.7, label: "渡荒の雷 (A1×3)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.0, gauge: 1, icdGroup: "cyno-a1", hits: 12, hitInterval: 0.95 },
        ],
      },
    {
        id: "q_combo_stellar",
        shortLabel: "Q 連撃・星電導",
        name: "星電導強化 聖儀・煢狼の行進 (通常42打 + 強化E×4 + 渡荒の雷星電導×12 + 熟知+200)",
        kind: "burst",
        duration: 18.43,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 2.5, element: "electro", count: 1.5 },
          { offset: 6.0, element: "electro", count: 1.5 },
          { offset: 9.5, element: "electro", count: 1.5 },
          { offset: 13.0, element: "electro", count: 1.5 },
        ],
        buffs: [
          {
            id: "cyno-stellar-em",
            label: "セノ星電導強化: 熟知+200 & 渡荒星電導+600%EM実数加算",
            target: "self",
            startOffset: 0.2,
            duration: 17,
            dynamic: ({ sourceStats }) => ({
              em: 200,
              flatDmg: {
                stellarConduct: (sourceStats.em + 200) * 6.0,
              },
            }),
          },
        ],
        hits: [
          // 通常連撃 (N1×9 + N2×9 + N3×8 + N4(2連)×8 = 42ヒット, A4 +150%EM加算)
          { offset: 1.0, label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.547, gauge: 1, icdGroup: "cyno-na", hits: 9, hitInterval: 1.6 },
          { offset: 1.35, label: "冥祭N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "cyno-na", hits: 9, hitInterval: 1.6 },
          { offset: 1.75, label: "冥祭N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 2.068, gauge: 1, icdGroup: "cyno-na", hits: 8, hitInterval: 1.8 },
          { offset: 2.15, label: "冥祭N4(1)", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.022, gauge: 1, icdGroup: "cyno-na", hits: 8, hitInterval: 1.8 },
          { offset: 2.3, label: "冥祭N4(2)", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.022, gauge: 1, icdGroup: "cyno-na", hits: 8, hitInterval: 1.8 },
          // 強化E (末路 282.2% + ダメバフ+35%) × 4回
          { offset: 2.8, label: "秘儀・冥途渡し (末路)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.822, customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 3.8 },
          // 渡荒の雷 sE (星電導変換: 200%ATK × 3本 × 4回 = 12発, 各発に +600%EM 実数加算!)
          { offset: 2.95, label: "渡荒の雷 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 2.0, gauge: 0, icdGroup: "none", hits: 12, hitInterval: 1.15, stellarType: "conduct" },
        ],
      },
  ],
};
