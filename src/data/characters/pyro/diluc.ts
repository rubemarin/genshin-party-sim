import type { CharacterDef } from "../../../types/sim";

/**
 * ディルック (Diluc) ★5 炎 / 両手剣
 * 公式仕様 (kqmsim diluc, Lv10):
 * - E (逆焔の刃): 3段自動進行 (30F/36F/57F, 169.92%/175.68%/231.84%, 各炎粒子1.33, CD10s)
 * - Q (黎明): 138F(2.30s), CD12s (斬撃367.2% + 継続108%×3 + 爆裂367.2% + A4炎ダメ+20% 12s)
 * - N1〜N4: 32/46/34/99F (177.31%/173.23%/195.33%/264.86%, 炎付与)
 * - C1: HP50%超に与ダメ+15% / C2: 被弾ATK+30% / C4: 2・3段目Eダメ+40% / C6: E後通常ダメ+30%
 */
export const diluc: CharacterDef = {
  id: "diluc",
  name: "ディルック",
  enName: "Diluc",
  element: "pyro",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/diluc.webp",
  energyCost: 40,
  base: { hp: 12980.67, atk: 334.85, def: 783.93, em: 0 },
  ascension: { cr: 19.2 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "crimsonwitchofflames",
  defaultMains: { sands: "em", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 2 ? 20 : 0,
    dmgBonus: {
      ...(slot.constellation >= 1 ? { all: 10 } : {}),
      ...(slot.constellation >= 4 ? { skill: 25 } : {}),
      ...(slot.constellation >= 6 ? { normal: 30 } : {}),
    },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "逆焔の刃 (3段自動進行: 169.9%→175.7%→231.8% + 各炎粒子1.33)",
      kind: "skill",
      duration: 0.5,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 1.33 }],
      hits: [
        { offset: 0.4, label: "逆焔の刃 1段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.6992, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se2",
      shortLabel: "E2",
      name: "逆焔の刃 2段 (自動進行: 175.7% + 炎粒子1.33)",
      kind: "skill",
      hidden: true,
      duration: 0.6,
      cancelDuration: { dash: 0.47, jump: 0.52 },
      particles: [{ offset: 0.47, element: "pyro", count: 1.33 }],
      hits: [
        { offset: 0.47, label: "逆焔の刃 2段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se3",
      shortLabel: "E3",
      name: "逆焔の刃 3段 (自動進行: 231.8% + 炎粒子1.33)",
      kind: "skill",
      hidden: true,
      duration: 0.95,
      cancelDuration: { dash: 0.78, jump: 0.8 },
      particles: [{ offset: 0.77, element: "pyro", count: 1.33 }],
      hits: [
        { offset: 0.77, label: "逆焔の刃 3段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.3184, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "黎明 (斬撃367.2% + 継続108%×3 + 爆裂367.2% + A4炎ダメ+20% 12s)",
      kind: "burst",
      duration: 2.3,
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "diluc-a4-pyro",
          label: "ディルックA4: 炎元素ダメ+20%",
          target: "self",
          startOffset: 0.85,
          duration: 12,
          stats: { dmgBonus: { pyro: 20 } },
        },
      ],
      hits: [
        { offset: 0.85, label: "黎明 斬撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 3.672, gauge: 2, icdGroup: "none" },
        { offset: 1.35, label: "黎明 継続", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.08, gauge: 1, icdGroup: "diluc-q", hits: 3, hitInterval: 0.25 },
        { offset: 2.15, label: "黎明 爆裂", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 3.672, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "高空落下攻撃 (441.9% 炎付与)",
      kind: "normal",
      duration: 1.05,
      cancelDuration: { dash: 0.67 },
      hits: [
        { offset: 0.67, label: "高空落下攻撃", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.419, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数 / 炎付与)",
      kind: "normal",
      duration: 0.53,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.4, label: "炎通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.7731, gauge: 1, icdGroup: "diluc-n" }],
        },
        {
          stepDuration: 0.77,
          hits: [{ offset: 0.65, label: "炎通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.7323, gauge: 1, icdGroup: "diluc-n" }],
        },
        {
          stepDuration: 0.57,
          hits: [{ offset: 0.43, label: "炎通常3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.9533, gauge: 1, icdGroup: "diluc-n" }],
        },
        {
          stepDuration: 1.65,
          hits: [{ offset: 0.82, label: "炎通常4", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 2.6486, gauge: 1, icdGroup: "diluc-n" }],
        },
      ],
    },
  ],
};
