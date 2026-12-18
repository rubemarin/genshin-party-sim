import type { CharacterDef } from "../../../types/sim";

export const lyney: CharacterDef = {
  id: "lyney",
  name: "リネ",
  enName: "Lyney",
  element: "pyro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/lyney.png",
  energyCost: 60,
  base: {
      "hp": 11021.32,
      "atk": 318.11,
      "def": 537.99,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "thefirstgreatmagic",
  defaultArtifactId: "marechausseehunter",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "pyroDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct"
    ],
  passive: () => ({
    // A4(炎付着時ダメ)・C2(出場2s毎CD+20%×3)・C4(重撃6s炎耐性-20%)はエンジン側でリアルタイム計算
  }),
  combos: [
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
        id: "4ca_q_e",
        shortLabel: "4CA Q E",
        name: "プロップ重撃×4 + 爆発 + 5層スキル (炎粒子5)",
        kind: "charged",
        duration: 10.8,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 8.8, element: "pyro", count: 5 }],
        hits: [
          { offset: 1.5, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.11, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 1.65 },
          { offset: 2.1, label: "プロップ花火 (A1)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.92, gauge: 1, icdGroup: "lyney-hat", hits: 4, hitInterval: 1.65 },
          { offset: 7.7, label: "大魔術・ミラクルパレード", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 10.22, gauge: 1, icdGroup: "none" },
          { offset: 8.8, label: "ビウィルダリングライト", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.0096, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "5ca_q_e",
        shortLabel: "3CA Q 2CA E",
        name: "最新コンボ 3CA + Q即キャンセル + 2CA + 5層E (C1追加ハット込 + 炎粒子5)",
        kind: "charged",
        duration: 12.22,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 11.7, element: "pyro", count: 5 }],
        hits: [
          // 前半 3CA (aim:3 = 5.55s) + C1追加ハット1体
          { offset: 1.72, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.1104, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 1.85 },
          { offset: 2.35, label: "プロップ花火 (A1/C1)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9232, gauge: 1, icdGroup: "lyney-hat", hits: 4, hitInterval: 1.35 },
          // Q + delay(11) + 即キャンセル (5.55 - 7.70s) + Q召喚ハット花火
          { offset: 6.45, label: "大魔術・ミラクルパレード", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.772, gauge: 2, icdGroup: "none" },
          { offset: 7.25, label: "ミラクルパレード 花火", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 7.452, gauge: 1, icdGroup: "none" },
          { offset: 7.60, label: "プロップ花火 (Q召喚)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9232, gauge: 1, icdGroup: "lyney-hat" },
          // 後半 2CA (7.70 - 11.40s)
          { offset: 9.42, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.1104, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 1.85 },
          { offset: 10.05, label: "プロップ花火 (A1)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9232, gauge: 1, icdGroup: "lyney-hat", hits: 2, hitInterval: 1.60 },
          // 5層E (11.40 - 12.22s)
          { offset: 11.75, label: "ビウィルダリングライト", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.0096, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
