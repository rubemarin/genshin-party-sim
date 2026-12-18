import type { CharacterDef } from "../../../types/sim";

/**
 * ディルック (Diluc) ★5 炎 / 両手剣
 * 公式仕様 (kqmsim diluc):
 * - E (逆焔の刃): 最大3段連続発動(170% + 176% + 232% ATK, 炎粒子4)
 * - Q (黎明): 斬撃367.2% + 継続108%×4 + 爆裂367.2%、A4で12秒間炎付与＆炎ダメ+20%
 * - C1: HP50%超の敵に与ダメ+15% / C2: 被弾でATK+30% / C6: スキル後の通常ダメ+30%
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
    dmgBonus: {
      ...(slot.constellation >= 1 ? { all: 10 } : {}),
      ...(slot.constellation >= 6 ? { normal: 30 } : {}),
    },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "逆焔の刃 (1段 + 炎粒子1.33)",
      kind: "skill",
      duration: 0.5,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 1.33 }],
      hits: [
        { offset: 0.35, label: "逆焔の刃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.6992, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "黎明 (斬撃367% + 継続 + 爆裂 + A4炎ダメ+20% 12s)",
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
      id: "n3c",
      shortLabel: "3(N1E)",
      name: "炎付与通常 + 逆焔の刃 3段 (炎粒子4)",
      kind: "normal",
      duration: 3.6,
      cooldown: 10,
      cdGroup: "skill",
      particles: [
        { offset: 0.6, element: "pyro", count: 1.33 },
        { offset: 1.8, element: "pyro", count: 1.33 },
        { offset: 3.0, element: "pyro", count: 1.33 },
      ],
      hits: [
        { offset: 0.3, label: "炎通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.7731, gauge: 1, icdGroup: "diluc-n" },
        { offset: 0.6, label: "逆焔の刃1段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.6992, gauge: 1, icdGroup: "none" },
        { offset: 1.4, label: "炎通常2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.7322, gauge: 1, icdGroup: "diluc-n" },
        { offset: 1.8, label: "逆焔の刃2段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "none" },
        { offset: 2.6, label: "炎通常3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 2.1924, gauge: 1, icdGroup: "diluc-n" },
        { offset: 3.0, label: "逆焔の刃3段", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.3184, gauge: 1, icdGroup: "none" },
      ],
    },
  ],
};
