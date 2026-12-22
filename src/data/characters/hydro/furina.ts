import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * フリーナ (Furina) ★5 水 / 片手剣
 * KQMsim (furina) 準拠:
 * - E (サロン・ソリティア): 53F (Swap, D/J 18F, W 42F), CD20s, 召喚14.16%HP + サロン3体独立1.4x追撃 (5.82% / 10.73% / 14.92%HP)
 * - Q (万民のカルナバル): 111F (Swap), CD15s, 60族, 20.53%HP + 動的テンション(0〜300 / C1:150〜400 / C2:獲得3.5x&超過HP+140%)
 * - C (重撃): 37F (D/J/Swap 33F), 146.7%
 * - N(x) (通常4段): 31/23/36/53F (C6は水付与+HP18%実数加算)
 * - C3: Q Lv+3, C4: エネルギー回復+16, C5: E Lv+3, C6: E後10s最大6ヒット水付与+HP18%加算
 */
function buildFurinaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "サロン・ソリティア (3体独立1.4x追撃)",
      kind: "skill",
      duration: 0.883,
      cancelDuration: { dash: 0.3, jump: 0.3, walk: 0.7 },
      cooldown: 20,
      cdGroup: "skill",
      hits: [
        { offset: 0.3, label: "サロン召喚", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.14155 * eMult).toFixed(5)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "furina-cheval",
          label: "シュヴァルマラン",
          startOffset: 1.5,
          interval: 1.65,
          count: 11,
          particlePerTick: { element: "hydro", count: 0.55 },
          hit: { label: "シュヴァルマラン", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.05818 * eMult).toFixed(5)), specialMult: 1.4, gauge: 1, icdGroup: "furina-e" },
        },
        {
          id: "furina-usher",
          label: "ウッシャー",
          startOffset: 2.3,
          interval: 3.1,
          count: 6,
          hit: { label: "ウッシャー", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.10728 * eMult).toFixed(5)), specialMult: 1.4, gauge: 1, icdGroup: "furina-e" },
        },
        {
          id: "furina-crab",
          label: "クラバレッタ",
          startOffset: 3.5,
          interval: 4.8,
          count: 4,
          hit: { label: "クラバレッタ", category: "skill", element: "hydro", scaleStat: "hp", multiplier: Number((0.14918 * eMult).toFixed(5)), specialMult: 1.4, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "万民のカルナバル (動的テンション0〜300 / C1:初期150・上限400 / C2:獲得×3.5)",
      kind: "burst",
      duration: 1.85,
      cancelDuration: { dash: 1.917, jump: 1.917 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.633, label: "万民のカルナバル", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.20532 * qMult).toFixed(5)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (146.7% / アルケー切替)",
      kind: "charged",
      duration: 0.617,
      cancelDuration: { dash: 0.55, jump: 0.55 },
      hits: [
        { offset: 0.55, label: "重撃", category: "charged", element: cons >= 6 ? "hydro" : "physical", scaleStat: "atk", multiplier: 1.4671, gauge: cons >= 6 ? 1 : 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.517,
      hits: [
        { offset: 0.25, label: "通常1段", category: "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: "atk", multiplier: 0.9565, gauge: cons >= 6 ? 1 : 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.25, label: "通常1段", category: "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: "atk", multiplier: 0.9565, gauge: cons >= 6 ? 1 : 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.383,
          hits: [{ offset: 0.2, label: "通常2段", category: "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: "atk", multiplier: 0.8644, gauge: cons >= 6 ? 1 : 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.35, label: "通常3段", category: "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: "atk", multiplier: 1.0896, gauge: cons >= 6 ? 1 : 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.883,
          hits: [{ offset: 0.45, label: "通常4段", category: "normal", element: cons >= 6 ? "hydro" : "physical", scaleStat: "atk", multiplier: 1.4489, gauge: cons >= 6 ? 1 : 0, icdGroup: "normal" }],
        },
      ],
    },
  ];
}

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
    hp: 15307.39,
    atk: 243.96,
    def: 695.54,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "splendoroftranquilwaters",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
    sands: "hpPct",
    goblet: "hpPct",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "hpPct", "er"],
  passive: ({ stats, slot }) => {
    const skillBonus = Math.min(28, (stats.hp / 1000) * 0.7);
    return {
      dmgBonus: { skill: skillBonus },
      ...(slot.constellation >= 6
        ? { flatDmg: { normal: stats.hp * 0.18, charged: stats.hp * 0.18 } }
        : {}),
    };
  },
  constellationEnergy: (cons) => (cons >= 4 ? 16 : 0),
  combos: buildFurinaCombos(0),
  getCombos: buildFurinaCombos,
};
