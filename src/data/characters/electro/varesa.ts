import type { CharacterDef } from "../../../types/sim";

export const varesa: CharacterDef = {
  id: "varesa",
  name: "ヴァレサ",
  enName: "Varesa",
  element: "electro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/varesa.png",
  energyCost: 70,
  base: {
      "hp": 12699.01,
      "atk": 356.38,
      "def": 781.62,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "vividnotions",
  defaultArtifactId: "longnightsoath",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "electroDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  passive: ({ slot }) => ({
    // A4(夜魂バースト攻撃+35%×2層)およびA1(情熱モード落下実数加算50%/180%ATK)はエンジン側でリアルタイム計算
    ...(slot.constellation >= 6
      ? { categoryCr: { plunge: 10, burst: 10 }, categoryCd: { plunge: 100, burst: 100 } }
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 2 ? 23 : 0), // C2: 特殊爆発×2でエネルギー+11.5×2
  combos: [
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
        id: "plunge_combo",
        shortLabel: "落下ループ",
        name: "ECP×4 + 特殊爆発カブラム×2 (A1加算180%ATK + 雷粒子6)",
        kind: "special",
        duration: 11.55,
        particles: [
          { offset: 0.6, element: "electro", count: 3 },
          { offset: 4.5, element: "electro", count: 3 },
        ],
        hits: [
          // セット1: E→CA→落下→猛烈落下→特殊Q (エネルギー30相当)
          { offset: 0.4, label: "突進E", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.9152, gauge: 1, icdGroup: "none" },
          { offset: 1.2, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5, gauge: 1, icdGroup: "none" },
          { offset: 2.3, label: "猛烈落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 8.2, gauge: 1, icdGroup: "none" },
          { offset: 3.1, label: "特殊爆発カブラム", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
          // セット2
          { offset: 4.4, label: "突進E", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.9152, gauge: 1, icdGroup: "none" },
          { offset: 5.2, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5, gauge: 1, icdGroup: "none" },
          { offset: 6.3, label: "猛烈落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 8.2, gauge: 1, icdGroup: "none" },
          { offset: 7.1, label: "特殊爆発カブラム", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
          // 締め落下
          { offset: 8.3, label: "猛烈落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 8.2, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
