import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 鍾離 (Zhongli) ★5 岩 / 長柄武器
 * KQMsim (zhongli) 準拠:
 * - E (地心・一回押し): 37F (Swap, D/J 23F), CD4s, 28.8% + 岩脊共鳴57.6%×6 + 全耐性-20%
 * - hE (地心・長押し): 96F (D/J 55F), CD12s, 144.0% + 玉璋シールド(全耐性-20% 20s) + 共鳴57.6%×6 + 岩粒子2.5
 * - Q (天星): 138F (Swap, D/J 123F), CD12s, 40族, 899.72% + A4 HP33%加算
 * - C (重撃): 31F (D/J 4F), 219.47%
 * - N(x) (通常6段): 18/13/19/34/27/54F
 */
function buildZhongliCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.2048 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "地心・一回押し (28.8% + 共鳴57.6%×6 + 岩粒子2.5)",
      kind: "skill",
      duration: 0.617,
      cancelDuration: { dash: 0.383, jump: 0.383 },
      cooldown: 4,
      cdGroup: "skill",
      particles: [
        { offset: 2, element: "geo", count: 0.5 },
        { offset: 5, element: "geo", count: 0.5 },
        { offset: 8, element: "geo", count: 0.5 },
        { offset: 11, element: "geo", count: 0.5 },
        { offset: 14, element: "geo", count: 0.5 },
      ],
      buffs: [
        {
          id: "zhongli-e-buff",
          label: "鍾離 玉璋シールド: 全元素・物理耐性-20%",
          target: "party",
          startOffset: 0.25,
          duration: 20,
          stats: { resShred: { all: 20 } },
        },
      ],
      hits: [
        { offset: 0.35, label: "地心(一回)", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((0.288 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "zhongli-e-off",
          label: "岩脊共鳴",
          startOffset: 2.0,
          interval: 2.0,
          count: 6,
          hit: { label: "岩脊共鳴", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((0.576 * eMult).toFixed(4)), gauge: 1, icdGroup: "zhongli-off" },
        },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "地心・長押し (玉璋シールド全耐性-20% 20s + 144% + 共鳴×6)",
      kind: "skill",
      duration: 1.6,
      cancelDuration: { dash: 0.917, jump: 0.917 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [
        { offset: 2, element: "geo", count: 0.5 },
        { offset: 5, element: "geo", count: 0.5 },
        { offset: 8, element: "geo", count: 0.5 },
        { offset: 11, element: "geo", count: 0.5 },
        { offset: 14, element: "geo", count: 0.5 },
      ],
      buffs: [
        {
          id: "zhongli-e-buff",
          label: "鍾離 玉璋シールド: 全元素・物理耐性-20%",
          target: "party",
          startOffset: 0.8,
          duration: 20,
          stats: { resShred: { all: 20 } },
        },
      ],
      hits: [
        { offset: 0.8, label: "地心(長押し)", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((1.44 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "zhongli-e-off",
          label: "岩脊共鳴",
          startOffset: 2.5,
          interval: 2.0,
          count: 6,
          hit: { label: "岩脊共鳴", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((0.576 * eMult).toFixed(4)), gauge: 1, icdGroup: "zhongli-off" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "天星 (899.7% + A4 HP33%加算)",
      kind: "burst",
      duration: 2.3,
      cancelDuration: { dash: 2.05, jump: 2.05 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.683, label: "天星", category: "burst", element: "geo", scaleStat: "atk", multiplier: Number((8.9972 * qMult).toFixed(4)), gauge: 4, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (219.5%)",
      kind: "charged",
      duration: 0.517,
      cancelDuration: { dash: 0.1, jump: 0.1 },
      hits: [
        { offset: 0.067, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.1947, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.183, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6082, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.183, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6082, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.217,
          hits: [{ offset: 0.15, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6158, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.133, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.763, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.567,
          hits: [{ offset: 0.267, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.849, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [
            { offset: 0.183, label: "通常5段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.212, gauge: 0, icdGroup: "none" },
            { offset: 0.3, label: "通常5段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.212, gauge: 0, icdGroup: "none" },
            { offset: 0.383, label: "通常5段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.212, gauge: 0, icdGroup: "none" },
            { offset: 0.483, label: "通常5段-4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.212, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.9,
          hits: [{ offset: 0.483, label: "通常6段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.077, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const zhongli: CharacterDef = {
  id: "zhongli",
  name: "鍾離",
  enName: "Zhongli",
  element: "geo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/zhongli.webp",
  energyCost: 40,
  base: {
    hp: 14695.09,
    atk: 251.14,
    def: 737.81,
    em: 0,
  },
  ascension: {
    geoDmg: 28.8,
  },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: {
    sands: "hpPct",
    goblet: "hpPct",
    circlet: "hpPct",
  },
  subStatPriority: ["hpPct", "cr", "cd", "er"],
  passive: ({ stats }) => ({
    flatDmg: {
      normal: stats.hp * 0.0139,
      skill: stats.hp * 0.019,
      burst: stats.hp * 0.33,
    },
  }),
  combos: buildZhongliCombos(0),
  getCombos: buildZhongliCombos,
};
