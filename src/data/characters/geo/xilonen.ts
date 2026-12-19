import type { CharacterDef } from "../../../types/sim";

/**
 * シロネン (Xilonen) ★5 岩 / 片手剣
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「エエカトル・ロアー」: 102.38% / 54.11%×2 / 144.20% / 重撃 180.54%
 *   - ブレードハント(夜魂中・DEF参照・岩1U): 110.74% / 108.82% / 130.10% / 170.05%
 * - 元素スキル「ヨワル・スクラッチ」(CT7s, 岩粒子4, サンプル音源15s):
 *   - 突進 322.56% DEF / サンプル音源耐性ダウン -36% (C3: -45%)
 * - 元素爆発「オセロット・キューポイント！」(CT15s, エネ60):
 *   - 本体 506.30% DEF (1U) / PHEC2名以上→継続回復(187.2%DEF+1101.71) / PHEC2名未満→追加ビート506.30%DEF×2
 * - A1(ネトティリズトリの残響): PHEC2名以上→通常/落下で夜魂+35 / PHEC2名未満→通常・落下ダメ+30%
 * - A4(ポータブル・アーマー): 夜魂バースト時 DEF+20% (15s)
 * - C1〜C6: エンジン側 xilonenState で動的適用 (C2雷エネ+25は事前ER計算へ反映)
 */
export const xilonen: CharacterDef = {
  id: "xilonen",
  name: "シロネン",
  enName: "Xilonen",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/xilonen.webp",
  energyCost: 60,
  base: {
    hp: 12405.11,
    atk: 275.06,
    def: 929.95,
    em: 0,
  },
  ascension: {
    defPct: 36,
  },
  defaultWeaponId: "peakpatrolsong",
  defaultArtifactId: "archaicpetra",
  defaultMains: {
    sands: "er",
    goblet: "defPct",
    circlet: "cr",
  },
  subStatPriority: ["er", "defPct", "cr", "cd"],
  passive: () => ({
    // A1/A4/サンプル音源/C2〜C6 はすべてエンジン側 xilonenState で動的適用
  }),
  combos: [
    {
      id: "e_n2",
      shortLabel: "E N2",
      name: "ヨワル・スクラッチ + ブレードハントN2 (サンプル音源起動15s 耐性-36%[C3:-45%] + 岩粒子4)",
      kind: "skill",
      duration: 1.35,
      cooldown: 7,
      cdGroup: "skill",
      particles: [{ offset: 0.8, element: "geo", count: 4 }],
      buffs: [],
      hits: [
        { offset: 0.4, label: "ヨワル・スクラッチ 突進", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.2256, gauge: 1, icdGroup: "none" },
        { offset: 0.85, label: "ブレードハント1段", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.1074, gauge: 1, icdGroup: "xilonen-na" },
        { offset: 1.15, label: "ブレードハント2段", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.0882, gauge: 1, icdGroup: "xilonen-na" },
      ],
    },
    {
      id: "e",
      shortLabel: "E",
      name: "ヨワル・スクラッチ (322.56% DEF + 夜魂の加護9s + 岩粒子4)",
      kind: "skill",
      duration: 0.55,
      cooldown: 7,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "geo", count: 4 }],
      hits: [
        { offset: 0.35, label: "ヨワル・スクラッチ 突進", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.2256, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "オセロット・キューポイント！ (506.30% DEF + PHEC2以上回復 / PHEC2未満追加ビート×2)",
      kind: "burst",
      duration: 1.53,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "オセロット・キューポイント", category: "burst", element: "geo", scaleStat: "def", multiplier: 5.063, gauge: 1, icdGroup: "xilonen-q" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (180.54%)",
      kind: "charged",
      duration: 0.8,
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.8054, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段・夜魂中はブレードハントDEF岩倍率、通常時は3段まで)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0238, gauge: 0, icdGroup: "xilonen-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0238, gauge: 0, icdGroup: "xilonen-na" }],
        },
        {
          stepDuration: 0.4,
          hits: [
            { offset: 0.18, label: "通常2段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5411, gauge: 0, icdGroup: "xilonen-na" },
            { offset: 0.32, label: "通常2段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5411, gauge: 0, icdGroup: "xilonen-na" },
          ],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.28, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.442, gauge: 0, icdGroup: "xilonen-na" }],
        },
        {
          stepDuration: 0.58,
          hits: [{ offset: 0.32, label: "ブレードハント4段", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.7005, gauge: 1, icdGroup: "xilonen-na" }],
        },
      ],
    },
  ],
};
