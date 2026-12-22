import type { CharacterDef } from "../../../types/sim";

/**
 * 刻晴 (Keqing) ★5 雷 / 片手剣
 * 公式仕様 (kqmsim keqing, Lv10):
 * - E (星辰帰位): 1回目 28F(0.47s) CD7.5s 90.72% → 再発動 `se` 42F(0.70s) 302.4% + 雷粒子2.5 + 雷付与5s
 * - Q (天街巡遊): 122F(2.03s), CD12s (158.4% + 43.2%×8 + 339.84% + A4 CR+15%/ER+15% 8s)
 * - C (重撃): 35F(0.58s) / D・J24F(0.40s) (151.81% + 170.00%)
 * - N1〜N5: 15/16/27/31/66F (81.09%/81.09%/107.61%/62.22%+68.00%/132.43%)
 * - C4: 雷反応後ATK+25% / C6: 雷ダメ+24%
 */
export const keqing: CharacterDef = {
  id: "keqing",
  name: "刻晴",
  enName: "Keqing",
  element: "electro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/keqing.webp",
  energyCost: 40,
  base: { hp: 13103.12, atk: 322.89, def: 799.3, em: 0 },
  ascension: { cd: 38.4 },
  defaultWeaponId: "mistsplitterreforged",
  defaultArtifactId: "thunderingfury",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 4 ? 25 : 0,
    dmgBonus: { electro: slot.constellation >= 6 ? 24 : 0 },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "星辰帰位 (1回目90.7% → 再発動で自動切替302.4% + 雷粒子2.5)",
      kind: "skill",
      duration: 0.47,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      cooldown: 7.5,
      cdGroup: "skill",
      hits: [
        { offset: 0.42, label: "星辰帰位 雷楔", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.9072, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "E2",
      name: "星辰帰位・再発動 (302.4% + 雷粒子2.5 + 雷付与5s)",
      kind: "skill",
      hidden: true,
      duration: 0.7,
      cancelDuration: { dash: 0.27, jump: 0.27 },
      particles: [{ offset: 0.27, element: "electro", count: 2.5 }],
      hits: [
        { offset: 0.27, label: "星辰帰位 斬撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.024, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "天街巡遊 (158.4% + 43.2%×8 + 339.8% + A4会心率+15%/元チャ+15%)",
      kind: "burst",
      duration: 2.03,
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "keqing-a4",
          label: "刻晴A4: 会心率+15% / 元チャ+15%",
          target: "self",
          startOffset: 0.4,
          duration: 8,
          stats: { cr: 15, er: 15 },
        },
      ],
      hits: [
        { offset: 0.93, label: "天街巡遊 初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.584, gauge: 1, icdGroup: "keqing-q" },
        { offset: 1.15, label: "天街巡遊 連斬", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.432, gauge: 1, icdGroup: "keqing-q", hits: 8, hitInterval: 0.08 },
        { offset: 1.85, label: "天街巡遊 最終撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 3.3984, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (151.8% + 170.0% 雷付与)",
      kind: "charged",
      duration: 0.58,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.35, label: "重撃 1", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.5181, gauge: 1, icdGroup: "keqing-ca" },
        { offset: 0.4, label: "重撃 2", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.7, gauge: 1, icdGroup: "keqing-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数 / 雷付与)",
      kind: "normal",
      duration: 0.25,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.17, label: "通常1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.8109, gauge: 1, icdGroup: "keqing-n" }],
        },
        {
          stepDuration: 0.27,
          hits: [{ offset: 0.17, label: "通常2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.8109, gauge: 1, icdGroup: "keqing-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.23, label: "通常3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0761, gauge: 1, icdGroup: "keqing-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.18, label: "通常4-1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.6222, gauge: 1, icdGroup: "keqing-n" },
            { offset: 0.35, label: "通常4-2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.68, gauge: 1, icdGroup: "keqing-n" },
          ],
        },
        {
          stepDuration: 1.1,
          hits: [{ offset: 0.37, label: "通常5", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.3243, gauge: 1, icdGroup: "keqing-n" }],
        },
      ],
    },
  ],
};
