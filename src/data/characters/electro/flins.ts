import type { CharacterDef } from "../../../types/sim";

export const flins: CharacterDef = {
  id: "flins",
  name: "フリンズ",
  enName: "Flins",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/flins.png",
  energyCost: 80,
  base: {
      "hp": 12490.83,
      "atk": 351.59,
      "def": 808.52,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "bloodsoakedruins",
  defaultArtifactId: "nightoftheskysunveiling",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ stats, slot }) => ({
    stellarBaseDmgBonus: Math.min(14, (stats.atk / 100) * 0.7),
    reactionDmgBonus: { lunarCharged: 20 }, // A1
    em: Math.min(160, stats.atk * 0.08), // A4
    ...(slot.constellation >= 2 ? { resShred: { electro: 25 } } : {}), // C2: 雷耐性-25%
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 8 : 0), // C1: エネルギー+8回復
  combos: [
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
        id: "e_q_combo",
        shortLabel: "E sQ連撃",
        name: "北国の嵐 (強化通常 + 特殊爆発シンフォニー×3 月感電 + 雷粒子6)",
        kind: "special",
        duration: 9,
        cooldown: 16,
        cdGroup: "skill",
        usesBurstEnergy: true,
        particles: [
          { offset: 0.5, element: "electro", count: 3 },
          { offset: 4.5, element: "electro", count: 3 },
        ],
        hits: [
          { offset: 0.45, label: "スキル突進", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.2112, gauge: 1, icdGroup: "none" },
          // 1回目の特殊爆発シンフォニー (128.6% + 追加187.1%, 月感電係数3.0x!)
          { offset: 1.3, label: "雷鳴交響曲 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 1, icdGroup: "none", lunarType: "charged" },
          { offset: 1.55, label: "雷鳴交響曲・追加 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.8709, gauge: 0, icdGroup: "none", lunarType: "charged" },
          // 雷通常連撃
          { offset: 2.2, label: "強化通常連撃", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.6, gauge: 1, icdGroup: "flins-na", hits: 6, hitInterval: 0.42 },
          // 2回目の特殊爆発シンフォニー (月感電係数3.0x!)
          { offset: 4.8, label: "雷鳴交響曲 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 1, icdGroup: "none", lunarType: "charged" },
          { offset: 5.05, label: "雷鳴交響曲・追加 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.8709, gauge: 0, icdGroup: "none", lunarType: "charged" },
          // 通常連撃2
          { offset: 5.7, label: "強化通常連撃2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.6, gauge: 1, icdGroup: "flins-na", hits: 5, hitInterval: 0.42 },
          // 3回目の締めシンフォニー (月感電)
          { offset: 7.9, label: "雷鳴交響曲・終 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 1, icdGroup: "none", lunarType: "charged" },
          { offset: 8.15, label: "雷鳴交響曲・終追加 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.8709, gauge: 0, icdGroup: "none", lunarType: "charged" },
        ],
      },
  ],
};
