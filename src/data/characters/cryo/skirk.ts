import type { CharacterDef } from "../../../types/sim";

export const skirk: CharacterDef = {
  id: "skirk",
  name: "スカーク",
  enName: "Skirk",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/skirk.png",
  energyCost: 0,
  base: {
      "hp": 12417.35,
      "atk": 358.77,
      "def": 806.21,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "azurelight",
  defaultArtifactId: "finaleofthedeepgalleries",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct"
    ],
  passive: () => ({
    // A4「死河の渡り」(味方水/氷命中による独立乗算 1.1/1.2/1.7x & 爆発1.05/1.15/1.6x)・C2(攻撃+70%)・C4(攻撃+10/20/40%)はエンジン側でリアルタイム計算
  }),
  combos: [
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
        id: "e_3n5",
        shortLabel: "E 3N5",
        name: "七相一閃: 通常5段×3セット (計21ヒット, A4独立乗算1.7x)",
        kind: "normal",
        duration: 8.9,
        cooldown: 8,
        cdGroup: "skill",
        particles: [{ offset: 0.6, element: "cryo", count: 4 }],
        hits: [
          // 1セット目 (N1, N2, N3×2, N4×2, N5)
          { offset: 0.55, label: "七相N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
          { offset: 0.9, label: "七相N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" },
          { offset: 1.3, label: "七相N3-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 1.48, label: "七相N3-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 1.9, label: "七相N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 2.08, label: "七相N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 2.65, label: "七相N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" },
          // 2セット目
          { offset: 3.2, label: "七相N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
          { offset: 3.55, label: "七相N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" },
          { offset: 3.95, label: "七相N3-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 4.13, label: "七相N3-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 4.55, label: "七相N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 4.73, label: "七相N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 5.3, label: "七相N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" },
          // 3セット目
          { offset: 5.85, label: "七相N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
          { offset: 6.2, label: "七相N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" },
          { offset: 6.6, label: "七相N3-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 6.78, label: "七相N3-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
          { offset: 7.2, label: "七相N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 7.38, label: "七相N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
          { offset: 7.95, label: "七相N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" },
        ],
      },
    {
        id: "he",
        shortLabel: "hE",
        name: "極悪技・閃 長押し (蛇の狡智+45 + 虚境の裂け目全吸収)",
        kind: "skill",
        duration: 0.7,
        cooldown: 8,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 4 }],
        hits: [
          { offset: 0.35, label: "極悪技・閃 長押し", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.5, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "c",
        shortLabel: "C",
        name: "重撃 (虚境の裂け目全吸収・1個毎蛇の狡智+8 & C1追撃)",
        kind: "charged",
        duration: 0.55,
        hits: [
          { offset: 0.3, label: "スカーク重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.85, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "極悪技・滅 (蛇の狡智全消費・50超過分×34.8%加算, 死河の渡り独立乗算)",
        kind: "burst",
        duration: 1.75,
        cooldown: 15,
        cdGroup: "burst",
        hits: [
          { offset: 0.7, label: "極悪技・滅 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.20968, gauge: 1, icdGroup: "skirk-q", hits: 5, hitInterval: 0.12 },
          { offset: 1.45, label: "極悪技・滅 最終撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.6828, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q_ext",
        shortLabel: "Q(尽)",
        name: "極悪技・尽 (七相一閃中Q: 裂け目吸収→通常10ヒット与ダメ+8〜32% & C2攻撃+70%)",
        kind: "burst",
        duration: 0.7,
        cooldown: 15,
        cdGroup: "burst",
        hits: [
          { offset: 0.35, label: "極悪技・尽", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0.01, gauge: 0, icdGroup: "none" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜5段・七相一閃中は氷付与・上限超過時は自動で5)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.22, label: "七相N1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" },
        ],
        normalSequence: [
          {
            stepDuration: 0.35,
            hits: [{ offset: 0.22, label: "七相N1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.6256, gauge: 1, icdGroup: "skirk-na" }],
          },
          {
            stepDuration: 0.35,
            hits: [{ offset: 0.22, label: "七相N2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.3681, gauge: 1, icdGroup: "skirk-na" }],
          },
          {
            stepDuration: 0.48,
            hits: [
              { offset: 0.22, label: "七相N3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
              { offset: 0.38, label: "七相N3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4969, gauge: 1, icdGroup: "skirk-na" },
            ],
          },
          {
            stepDuration: 0.48,
            hits: [
              { offset: 0.22, label: "七相N4-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
              { offset: 0.38, label: "七相N4-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5921, gauge: 1, icdGroup: "skirk-na" },
            ],
          },
          {
            stepDuration: 0.65,
            hits: [{ offset: 0.40, label: "七相N5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 3.8868, gauge: 1, icdGroup: "skirk-na" }],
          },
        ],
      },
  ],
};
