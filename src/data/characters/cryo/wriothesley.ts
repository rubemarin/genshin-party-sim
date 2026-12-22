import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * リオセスリ (Wriothesley) ★5 氷 / 法器
 * KQMsim (wriothesley) 準拠:
 * - E (アイスファング・ラッシュ): 15F (N) / 19F (Swap), CD16s, 強化通常独立乗算170.3% (10s) + 氷粒子5
 * - Q (黒金狼の噛咬): 94F (Swap), CD15s, 60族, 228.96%×5 + ウーシア76.32%
 * - C (重撃 / 恩典の重撃): 52F (D/J 19F), 275.33% 氷 (星電導編成時は自動で星電導反応ダメージへ切替)
 * - N(x) (通常5段): 14/13/24/41/59F (星電導編成時はN4・N5が自動で星電導反応ダメージへ切替)
 * - A1/C1: 恩典の重撃ダメ+50%(C1:+200%), A4: ATK+30%, C2: Qダメ+200%, C3: 通常Lv+3, C5: Q Lv+3, C6: 恩典重撃CR+10%/CD+80%
 */
function buildWriothesleyCombos(cons: number): ComboActionDef[] {
  const naMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "アイスファング・ラッシュ (10s強化通常170.3% + 氷粒子5)",
      kind: "skill",
      duration: 0.25,
      cancelDuration: { dash: 0.35, jump: 0.333 },
      cooldown: 16,
      cdGroup: "skill",
      particles: [
        { offset: 1.5, element: "cryo", count: 1 },
        { offset: 3.5, element: "cryo", count: 1 },
        { offset: 5.5, element: "cryo", count: 1 },
        { offset: 7.5, element: "cryo", count: 1 },
        { offset: 9.5, element: "cryo", count: 1 },
      ],
      hits: [],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "黒金狼の噛咬 (229%×5 + ウーシア76.3%)",
      kind: "burst",
      duration: 1.567,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.65, label: "黒金狼の噛咬", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((2.2896 * qMult).toFixed(4)), gauge: 1, icdGroup: "wrio-q", hits: 5, hitInterval: 0.083 },
        { offset: 2.667, label: "霊息の棘", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((0.7632 * qMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "恩典の重撃 (275.3% 氷 / 星電導編成時は自動星電導変換)",
      kind: "charged",
      duration: 0.867,
      cancelDuration: { dash: 0.317, jump: 0.317, walk: 0.85 },
      hits: [
        { offset: 0.317, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: Number((2.75328 * naMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c_stellar",
      hidden: true,
      shortLabel: "C(星電導)",
      name: "恩典の重撃・星電導 (自動切替: 275.3% 星電導 + 固有星電導+122%)",
      kind: "charged",
      duration: 0.867,
      cancelDuration: { dash: 0.317, jump: 0.317, walk: 0.85 },
      hits: [
        { offset: 0.317, label: "強化重撃 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: Number((2.75328 * naMult).toFixed(4)), gauge: 0, icdGroup: "none", stellarType: "conduct", customBonus: { stellarDmgPct: 122 } },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段 / 星電導編成時はN4・N5が自動星電導変換)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.2, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.05478 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.2, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.05478 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
        {
          stepDuration: 0.217,
          hits: [{ offset: 0.167, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.02393 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.3, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.32882 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
        {
          stepDuration: 0.683,
          hits: [
            { offset: 0.417, label: "氷N4-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((0.74927 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" },
            { offset: 0.583, label: "氷N4-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((0.74927 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" },
          ],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.65, label: "氷N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.79374 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
      ],
    },
    {
      id: "n_stellar",
      hidden: true,
      shortLabel: "N(x)・星電導",
      name: "通常攻撃 N(x)・星電導 (自動切替: N4・N5が星電導変換)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.2, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.05478 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.2, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.05478 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
        {
          stepDuration: 0.217,
          hits: [{ offset: 0.167, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.02393 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.3, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: Number((1.32882 * naMult).toFixed(4)), gauge: 1, icdGroup: "wrio-na" }],
        },
        {
          stepDuration: 0.683,
          hits: [{ offset: 0.5, label: "N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: Number((1.358 * naMult).toFixed(4)), gauge: 0, icdGroup: "none", stellarType: "conduct", customBonus: { stellarDmgPct: 72 } }],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.65, label: "N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: Number((2.444 * naMult).toFixed(4)), gauge: 0, icdGroup: "none", stellarType: "conduct", customBonus: { stellarDmgPct: 110 } }],
        },
      ],
    },
  ];
}

export const wriothesley: CharacterDef = {
  id: "wriothesley",
  name: "リオセスリ",
  enName: "Wriothesley",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/wriothesley.webp",
  energyCost: 60,
  base: { hp: 13593.14, atk: 310.93, def: 763.17, em: 0 },
  ascension: { cd: 38.4 },
  defaultWeaponId: "cashflowsupervision",
  defaultArtifactId: "marechausseehunter",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    independentMult: { normal: 1.7031 },
    atkPct: 30, // A4
    dmgBonus: {
      charged: slot.constellation >= 1 ? 200 : 50, // A1 / C1 強化重撃ダメ+50% (C1で+200%)
      ...(slot.constellation >= 2 ? { burst: 200 } : {}), // C2: 爆発ダメ最大+200%
    },
    ...(slot.constellation >= 6
      ? { categoryCr: { charged: 10 }, categoryCd: { charged: 80 } }
      : {}),
  }),
  combos: buildWriothesleyCombos(0),
  getCombos: buildWriothesleyCombos,
};
