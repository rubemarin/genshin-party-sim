import type { CharacterDef } from "../../../types/sim";

export const gaming: CharacterDef = {
  id: "gaming",
  name: "嘉明",
  enName: "Gaming",
  element: "pyro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/gaming.png",
  energyCost: 60,
  base: {
      "hp": 11418.66,
      "atk": 301.6,
      "def": 703,
      "em": 0
    },
  ascension: {
      "atkPct": 24
    },
  defaultWeaponId: "fruitfulhook",
  defaultArtifactId: "crimsonwitchofflames",
  defaultMains: { sands: "em", goblet: "pyroDmg", circlet: "cd" },
  subStatPriority: [
      "cr",
      "cd",
      "em",
      "atkPct"
    ],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 2 ? 20 : 0, // C2: 超過回復時 攻撃力+20% (5s)
    // A4(実HP50%以上で踏雲献瑞ダメ+20%)はエンジン側で実HP%からリアルタイム計算
    ...(slot.constellation >= 6
      ? { categoryCr: { plunge: 20 }, categoryCd: { plunge: 40 } } // C6: 踏雲献瑞(落下)の会心率+20%/会心ダメ+40%
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 14 : 0),
  combos: [
    {
        id: "e",
        shortLabel: "E落下",
        name: "瑞獣登楼・初手E+低空落下 (炎下地付与 + 炎粒子2)",
        kind: "skill",
        duration: 1.45,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 0.9, element: "pyro", count: 2 }],
        hits: [
          { offset: 0.9, label: "踏雲献瑞 (初手E落下)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
        ],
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
        id: "q_6e",
        shortLabel: "Q 7(E落下)",
        name: "燦炎金猊舞 + 踏雲献瑞×7 (本家最新Config: 爆発+溶解6連+7発目炎残し)",
        kind: "burst",
        duration: 13.0,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 2.1, element: "pyro", count: 2 },
          { offset: 5.4, element: "pyro", count: 2 },
          { offset: 9.0, element: "pyro", count: 2 },
          { offset: 12.6, element: "pyro", count: 2 },
        ],
        hits: [
          // 本家最新 KQMsim Config (19.75s): Q激突 + 溶解6落下(plunge 1〜6) + 炎残し7発目(plunge 7, R2翠緑用)
          { offset: 0.70, label: "ウェンツァイ激突", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 6.6672, gauge: 1, icdGroup: "none" },
          { offset: 2.05, label: "踏雲献瑞 (1)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 3.65, label: "踏雲献瑞 (2)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 5.35, label: "踏雲献瑞 (3)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 7.15, label: "踏雲献瑞 (4)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 9.00, label: "踏雲献瑞 (5)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 11.10, label: "踏雲献瑞 (6)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
          { offset: 12.55, label: "踏雲献瑞 (7・炎残し)", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
