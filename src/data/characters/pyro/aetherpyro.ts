import type { CharacterDef } from "../../../types/sim";

/**
 * 炎主人公 (Traveler - Pyro) ★5 炎 / 片手剣
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「異邦の烈焔」: 87.89% / 85.85% / 104.72% / 115.26% / 139.91% / 重撃 110.50%+142.80%
 * - 元素スキル「流火の剣」(CT18s, 最大12s, 粒子CT2.9s×1個≈4個):
 *   - 一回押し(E): ブレイジング・ロック 50.54% (1s毎×12)
 *   - 長押し(hE): 長押し初撃 177.84% + バーニング・ロック連携 146.59% (3s毎×4)
 * - 元素爆発「燎原の灼炎」(CT18s, エネ70): 768.96% (1U) + 4s間毎秒夜魂+7
 * - A4(燻る残火): 炎反応エネ+5(12s CD) + 夜魂バーストエネ+4 (=計+9/ローテ)
 * - 異邦の星炎: 7元素共鳴ステ (CR+10% / CD+20% / ATK+20% / HP+20% / DEF+20% / ER+20% / EM+60) + 重撃・咬炎(+200%ATK炎重撃, 15s CD)
 * - C1〜C6: エンジン側 pyroTravelerState で動的適用 (C4 Q後9s炎ダメ+20%含む)
 */
export const aetherpyro: CharacterDef = {
  id: "aetherpyro",
  name: "炎主人公",
  enName: "Traveler (Pyro)",
  element: "pyro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetherpyro.webp",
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
      duration: 0.65,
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
        { offset: 0.35, label: "ブレイジング・ロック 初撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.5054, gauge: 1, icdGroup: "aetherpyro-click" },
      ],
      offFields: [
        {
          id: "aetherpyro-e-off",
          label: "ブレイジング・ロック",
          startOffset: 1.35,
          interval: 1.0,
          count: 11,
          hit: {
            label: "ブレイジング・ロック",
            category: "skill",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 0.5054,
            gauge: 1,
            icdGroup: "aetherpyro-click",
          },
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "流火の剣・長押し (初撃177.84% + バーニング・ロック146.59%×4 + A4エネ+9 + 炎粒子4)",
      kind: "skill",
      duration: 0.85,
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
        { offset: 0.45, label: "流火の剣 長押し", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.7784, gauge: 1, icdGroup: "aetherpyro-hold-start" },
      ],
      offFields: [
        {
          id: "aetherpyro-e-off",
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
            icdGroup: "aetherpyro-hold",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "燎原の灼炎 (768.96% 炎爆発 + 4s毎秒夜魂+7 + C4炎ダメ+20%)",
      kind: "burst",
      duration: 1.55,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "aetherpyro-c4",
          label: "炎主人公C4: 炎ダメ+20%",
          target: "self",
          startOffset: 0.85,
          duration: 9,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 4 ? { dmgBonus: { pyro: 20 } } : {},
        },
      ],
      hits: [
        { offset: 0.85, label: "燎原の灼炎", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 7.6896, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n3c",
      shortLabel: "N3C",
      name: "通常3段 + 重撃 (C6夜魂中は炎付与＆CD+40%)",
      kind: "normal",
      duration: 1.85,
      hits: [
        { offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "aetherpyro-n" },
        { offset: 0.55, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "aetherpyro-n" },
        { offset: 0.95, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "aetherpyro-n" },
        { offset: 1.45, label: "重撃1段", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "aetherpyro-ca" },
        { offset: 1.65, label: "重撃2段", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "aetherpyro-ca" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (110.50%+142.80% / 聖火の刃2層時は咬炎+200%ATK炎)",
      kind: "charged",
      duration: 0.85,
      hits: [
        { offset: 0.35, label: "重撃1段", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "aetherpyro-ca" },
        { offset: 0.55, label: "重撃2段", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "aetherpyro-ca" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・上限超過時は自動で5 / C6夜魂中は炎付与＆CD+40%)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "aetherpyro-n" },
      ],
      normalSequence: [
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "aetherpyro-n" }],
        },
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "aetherpyro-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.25, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "aetherpyro-n" }],
        },
        {
          stepDuration: 0.48,
          hits: [{ offset: 0.28, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1526, gauge: 0, icdGroup: "aetherpyro-n" }],
        },
        {
          stepDuration: 0.62,
          hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "aetherpyro-n" }],
        },
      ],
    },
  ],
};
