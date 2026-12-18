import type { CharacterDef } from "../../../types/sim";

export const kinich: CharacterDef = {
  id: "kinich",
  name: "キィニチ",
  enName: "Kinich",
  element: "dendro",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/kinich.png",
  energyCost: 70,
  base: {
      "hp": 12858.21,
      "atk": 332.46,
      "def": 801.6,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "fangofthemountainking",
  defaultArtifactId: "obsidiancodex",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "dendroDmg",
      "circlet": "cd"
    },
  subStatPriority: ["cr", "cd", "atkPct"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 1 ? { categoryCd: { skill: 100 } } : {}), // C1: 廻狩貫鱗砲の会心ダメ+100%
    ...(slot.constellation >= 2 ? { resShred: { dendro: 30 } } : {}), // C2: スキル命中で草耐性-30%
  }),
  combos: [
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
        id: "q",
        shortLabel: "Q",
        name: "偉大なる聖龍を崇拝せよ (241% + 龍息217%×5)",
        kind: "burst",
        duration: 2.1,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.0, label: "アハウ召喚", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.412, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "kinich-dragon-breath",
            label: "アハウ龍息",
            startOffset: 3.0,
            interval: 2.4,
            count: 5,
            hit: { label: "龍息", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.1733, gauge: 1, icdGroup: "kinich-q" },
          },
        ],
      },
    {
        id: "e_4cannon",
        shortLabel: "E 4砲",
        name: "懸狩り・宙の遊猟 (ループショット×12 + 廻狩貫鱗砲1237%×4 + 草粒子5)",
        kind: "skill",
        duration: 10.83,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 1.8, element: "dendro", count: 5 }],
        hits: [
          // 砲撃1 (A4+320%ATK加算 = 1557%)
          { offset: 0.6, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 2.1, label: "廻狩貫鱗砲(1) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          // 砲撃2 (A4+320%ATK加算)
          { offset: 3.0, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 4.5, label: "廻狩貫鱗砲(2) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          // 砲撃3
          { offset: 5.4, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 6.9, label: "廻狩貫鱗砲(3)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
          // 砲撃4
          { offset: 7.8, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 9.3, label: "廻狩貫鱗砲(4)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "e_5cannon",
        shortLabel: "E 5砲",
        name: "懸狩り・宙の遊猟 (ループショット×10 + 廻狩貫鱗砲1237%×5 + A4強化×2 + 草粒子5)",
        kind: "skill",
        duration: 10.6,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 1.8, element: "dendro", count: 5 }],
        hits: [
          // 本家 KQMsim Config: for c < 5 { attack:2; skill[hold=1]; } (5砲 + 燃焼でA4+320%ATK加算×2発)
          { offset: 0.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 1.7, label: "廻狩貫鱗砲(1) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          { offset: 2.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 3.7, label: "廻狩貫鱗砲(2) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          { offset: 4.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 5.7, label: "廻狩貫鱗砲(3)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
          { offset: 6.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 7.7, label: "廻狩貫鱗砲(4)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
          { offset: 8.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 9.7, label: "廻狩貫鱗砲(5)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
