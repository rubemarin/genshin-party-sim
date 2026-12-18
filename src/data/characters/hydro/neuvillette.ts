import type { CharacterDef } from "../../../types/sim";

export const neuvillette: CharacterDef = {
  id: "neuvillette",
  name: "ヌヴィレット",
  enName: "Neuvillette",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/neuvillette.png",
  energyCost: 70,
  base: {
      "hp": 14695.09,
      "atk": 208.32,
      "def": 576.42,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "tomeoftheeternalflow",
  defaultArtifactId: "marechausseehunter",
  defaultMains: {
      "sands": "hpPct",
      "goblet": "hydroDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "hpPct",
      "er"
    ],
  passive: () => ({
    // A1(水関連反応1〜3層独立乗算1.1/1.25/1.6x & C1/C2)およびA4(実HP%水ダメ最大+30%)はエンジン側でリアルタイム計算
  }),
  combos: [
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
        id: "3ca",
        shortLabel: "3CA",
        name: "重撃・衡平な裁量 ×3セット (計24ヒット, A1独立乗算1.6x)",
        kind: "charged",
        duration: 13.35,
        hits: [
          { offset: 0.5, label: "衡平な裁量 (1)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 3.9, label: "衡平な裁量 (2)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 7.3, label: "衡平な裁量 (3)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
    {
        id: "ca_q_e_ca",
        shortLabel: "CA Q E CA",
        name: "本家4CA前半: 重撃 → 爆発 → スキル → 重撃 (16ヒット + 爆発3ヒット + 水粒子4)",
        kind: "burst",
        duration: 9.8,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 5.5, element: "hydro", count: 4 }],
        hits: [
          { offset: 0.45, label: "衡平な裁量 (1)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 3.9, label: "海よ、私は帰ってきた", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.4006, gauge: 2, icdGroup: "none" },
          { offset: 4.5, label: "激浪(1)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1639, gauge: 1, icdGroup: "none" },
          { offset: 4.9, label: "激浪(2)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1639, gauge: 1, icdGroup: "none" },
          { offset: 5.4, label: "涙よ、必ず報いよう", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.2316, gauge: 1, icdGroup: "none" },
          { offset: 6.3, label: "衡平な裁量 (2)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
    {
        id: "2ca",
        shortLabel: "2CA",
        name: "本家4CA後半: 重撃・衡平な裁量 ×2セット (計16ヒット)",
        kind: "charged",
        duration: 7.0,
        hits: [
          { offset: 0.45, label: "衡平な裁量 (3)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
          { offset: 3.85, label: "衡平な裁量 (4)", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
    {
        id: "c",
        shortLabel: "C",
        name: "重撃・衡平な裁量 ×1セット (8ヒット・源水の雫最大3個吸収)",
        kind: "charged",
        duration: 3.4,
        hits: [
          { offset: 0.45, label: "衡平な裁量", category: "charged", element: "hydro", scaleStat: "hp", multiplier: 0.1447, gauge: 1, icdGroup: "neuv-ca", hits: 8, hitInterval: 0.36 },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.22, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.98238, gauge: 1, icdGroup: "normal" },
        ],
        normalSequence: [
          {
            stepDuration: 0.35,
            hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.98238, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.38,
            hits: [{ offset: 0.24, label: "通常2段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.83242, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.58,
            hits: [{ offset: 0.36, label: "通常3段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.30208, gauge: 1, icdGroup: "normal" }],
          },
        ],
      },
  ],
};
