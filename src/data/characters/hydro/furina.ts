import type { CharacterDef } from "../../../types/sim";

export const furina: CharacterDef = {
  id: "furina",
  name: "フリーナ",
  enName: "Furina",
  element: "hydro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/furina.png",
  energyCost: 60,
  base: {
      "hp": 15307.39,
      "atk": 243.96,
      "def": 695.54,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "splendoroftranquilwaters",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
      "sands": "hpPct",
      "goblet": "hpPct",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "hpPct",
      "er"
    ],
  passive: ({ stats }) => {
    // A4: HP1000毎にサロンダメ+0.7% (最大28%) ※C2超過テンションHP+140%はエンジン側でリアルタイム計算
    const skillBonus = Math.min(28, (stats.hp / 1000) * 0.7);
    return {
      dmgBonus: { skill: skillBonus },
    };
  },
  constellationEnergy: (cons) => (cons >= 4 ? 16 : 0), // C4: 5s毎にエネルギー+4(計約16)
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "サロン・ソリティア (3体独立1.4x追撃)",
        kind: "skill",
        duration: 0.65,
        cooldown: 20,
        cdGroup: "skill",
        hits: [
          { offset: 0.35, label: "サロン召喚", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1416, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "furina-cheval",
            label: "シュヴァルマラン",
            startOffset: 1.5,
            interval: 1.65,
            count: 11,
            particlePerTick: { element: "hydro", count: 0.55 },
            hit: { label: "シュヴァルマラン", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0582, specialMult: 1.4, gauge: 1, icdGroup: "furina-e" },
          },
          {
            id: "furina-usher",
            label: "ウッシャー",
            startOffset: 2.3,
            interval: 3.1,
            count: 6,
            hit: { label: "ウッシャー", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1073, specialMult: 1.4, gauge: 1, icdGroup: "furina-e" },
          },
          {
            id: "furina-crab",
            label: "クラバレッタ",
            startOffset: 3.5,
            interval: 4.8,
            count: 4,
            hit: { label: "クラバレッタ", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1492, specialMult: 1.4, gauge: 1, icdGroup: "none" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "万民のカルナバル (動的テンション0〜300 / C1:初期150・上限400 / C2:獲得×3.5)",
        kind: "burst",
        duration: 1.85,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.1, label: "万民のカルナバル", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.2053, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.95647, gauge: 0, icdGroup: "normal" },
        ],
        normalSequence: [
          {
            stepDuration: 0.35,
            hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.95647, gauge: 0, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.38,
            hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.86442, gauge: 0, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.45,
            hits: [{ offset: 0.27, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.08958, gauge: 0, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.65,
            hits: [{ offset: 0.40, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.44891, gauge: 0, icdGroup: "normal" }],
          },
        ],
      },
  ],
};
