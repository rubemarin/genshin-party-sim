import type { CharacterDef } from "../../../types/sim";

/**
 * 炎主人公(蛍) (Lumine - Pyro) ★5 炎 / 片手剣
 * KQMsim (traveler/common/pyro, gender=1) & LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「異邦の烈焔」: 24/21/27/38/64F (ヒット 16/10/19/23/14F), 87.89% / 85.85% / 104.72% / 115.26% / 139.91%
 * - 重撃: 58F (Swap・D・J 25F / 0.417s), 110.50%+142.80% (蛍仕様)
 * - 元素スキル「流火の剣」(CT18s, 最大12s, 炎粒子4): E 48F (D/J 31F) / hE 59F (D 60F, J 61F)
 * - 元素爆発「燎原の灼炎」(CT18s, エネ70): 47F (Swap), 768.96% (1U) + 4s間毎秒夜魂+7
 * - C1〜C6: エンジン側 pyroTravelerState で動的適用 (C4 Q後9s炎ダメ+20%含む)
 */
export const luminepyro: CharacterDef = {
  id: "luminepyro",
  name: "炎主人公(蛍)",
  enName: "Lumine (Pyro)",
  element: "pyro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/lumine.png",
  energyCost: 70,
  base: {
    hp: 10874.91,
    atk: 212.4,
    def: 682.52,
    em: 0,
  },
  ascension: {
    atkPct: 24,
  },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: {
    sands: "atkPct",
    goblet: "pyroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: () => ({
    // 異邦の星炎: 7元素共鳴強化効果 (風CR+10% / 岩DEF+20% / 雷ER+20% / 草EM+60 / 水HP+20% / 炎ATK+20% / 氷CD+20%)
    cr: 10,
    cd: 20,
    atkPct: 20,
    hpPct: 20,
    defPct: 20,
    er: 20,
    em: 60,
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "流火の剣・一回押し (ブレイジング・ロック50.54%×12 + A4エネ+9 + 炎粒子4)",
      kind: "skill",
      duration: 0.8,
      cancelDuration: { dash: 0.517, jump: 0.517 },
      cooldown: 18,
      cdGroup: "skill",
      particles: [
        { offset: 0.5, element: "pyro", count: 1 },
        { offset: 3.5, element: "pyro", count: 1 },
        { offset: 6.5, element: "pyro", count: 1 },
        { offset: 9.5, element: "pyro", count: 1 },
      ],
      flatEnergy: [{ offset: 2.0, amount: 9, target: "self" }], // A4: 炎反応+5 & 夜魂バースト+4
      hits: [
        { offset: 0.4, label: "ブレイジング・ロック 初撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.5054, gauge: 1, icdGroup: "luminepyro-click" },
      ],
      offFields: [
        {
          id: "luminepyro-e-off",
          label: "ブレイジング・ロック",
          startOffset: 1.4,
          interval: 1.0,
          count: 11,
          hit: {
            label: "ブレイジング・ロック",
            category: "skill",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 0.5054,
            gauge: 1,
            icdGroup: "luminepyro-click",
          },
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "流火の剣・長押し (初撃177.84% + バーニング・ロック146.59%×4 + A4エネ+9 + 炎粒子4)",
      kind: "skill",
      duration: 0.983,
      cancelDuration: { dash: 1.0, jump: 1.017 },
      cooldown: 18,
      cdGroup: "skill",
      particles: [
        { offset: 0.5, element: "pyro", count: 1 },
        { offset: 3.5, element: "pyro", count: 1 },
        { offset: 6.5, element: "pyro", count: 1 },
        { offset: 9.5, element: "pyro", count: 1 },
      ],
      flatEnergy: [{ offset: 2.0, amount: 9, target: "self" }],
      hits: [
        { offset: 0.833, label: "流火の剣 長押し", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.7784, gauge: 1, icdGroup: "luminepyro-hold-start" },
      ],
      offFields: [
        {
          id: "luminepyro-e-off",
          label: "バーニング・ロック",
          startOffset: 3.0,
          interval: 3.0,
          count: 4,
          hit: {
            label: "バーニング・ロック",
            category: "skill",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 1.4659,
            gauge: 1,
            icdGroup: "luminepyro-hold",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "燎原の灼炎 (768.96% 炎爆発 + 4s毎秒夜魂+7 + C4炎ダメ+20%)",
      kind: "burst",
      duration: 0.783,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "luminepyro-c4",
          label: "炎主人公(蛍)C4: 炎ダメ+20%",
          target: "self",
          startOffset: 0.667,
          duration: 9,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 4 ? { dmgBonus: { pyro: 20 } } : {},
        },
      ],
      hits: [
        { offset: 0.667, label: "燎原の灼炎", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 7.6896, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (110.50%+142.80% / 聖火の刃2層時は咬炎+200%ATK炎)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "重撃1段", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "luminepyro-ca" },
        { offset: 0.417, label: "重撃2段", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "luminepyro-ca" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・上限超過時は自動で5 / C6夜魂中は炎付与＆CD+40%)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.267, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "luminepyro-n" },
      ],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.267, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "luminepyro-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.167, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "luminepyro-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.317, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "luminepyro-n" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.383, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1526, gauge: 0, icdGroup: "luminepyro-n" }],
        },
        {
          stepDuration: 1.067,
          hits: [{ offset: 0.233, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "luminepyro-n" }],
        },
      ],
    },
  ],
};
