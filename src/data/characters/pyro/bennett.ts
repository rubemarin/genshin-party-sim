import type { CharacterDef } from "../../../types/sim";

/**
 * ベネット (Bennett) ★4 炎 / 片手剣
 * 公式仕様 (kqmsim bennett, Lv10):
 * - E (熱情過負荷・短押し): 41F(0.68s) / D22F / J23F, CD4s(A1適用) (247.68%, 炎粒子2.25)
 * - Q (素晴らしい旅): 51F(0.85s) / D49F, CD15s (419.04% + 基礎ATK×101%/C1:121%/C5:139% + C6炎ダメ+15%, 実効14s)
 * - C (重撃): 44F(0.73s) / D・J21F (110.5% + 120.0%)
 * - N1〜N5: 20/17/37/44/60F
 */
export const bennett: CharacterDef = {
  id: "bennett",
  name: "ベネット",
  enName: "Bennett",
  element: "pyro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/bennett.png",
  energyCost: 60,
  base: { hp: 12397.4, atk: 191.16, def: 771.25, em: 0 },
  ascension: { er: 26.7 },
  defaultWeaponId: "skywardblade",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "heal" },
  subStatPriority: ["er", "hpPct", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "熱情過負荷・短押し (247.7% + 炎粒子2.25)",
      kind: "skill",
      duration: 0.68,
      cancelDuration: { dash: 0.37, jump: 0.38 },
      cooldown: 4,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "pyro", count: 2.25 }],
      hits: [
        { offset: 0.27, label: "スキル短押し", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.4768, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "素晴らしい旅 (攻撃力大バフ 実効14s / C6炎ダメ+15%)",
      kind: "burst",
      duration: 0.85,
      cancelDuration: { dash: 0.82, jump: 0.83 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "bennett-q-atk",
          label: "ベネットQ: 攻撃力バフ",
          target: "party",
          startOffset: 0.45,
          duration: 14.0,
          dynamic: ({ sourceStats, sourceSlot }) => {
            const ratio = sourceSlot.constellation >= 5 ? 1.39 : sourceSlot.constellation >= 1 ? 1.21 : 1.01;
            return {
              atkFlat: Math.round(sourceStats.baseAtk * ratio),
              dmgBonus: sourceSlot.constellation >= 6 ? { pyro: 15 } : {},
            };
          },
        },
      ],
      hits: [
        { offset: 0.55, label: "爆発初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 4.1904, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 120.0%)",
      kind: "charged",
      duration: 0.73,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      hits: [
        { offset: 0.17, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "bennett-c" },
        { offset: 0.35, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2002, gauge: 0, icdGroup: "bennett-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8806, gauge: 0, icdGroup: "bennett-n" }],
        },
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.15, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8449, gauge: 0, icdGroup: "bennett-n" }],
        },
        {
          stepDuration: 0.62,
          hits: [{ offset: 0.22, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0795, gauge: 0, icdGroup: "bennett-n" }],
        },
        {
          stepDuration: 0.73,
          hits: [{ offset: 0.42, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1798, gauge: 0, icdGroup: "bennett-n" }],
        },
        {
          stepDuration: 1.0,
          hits: [{ offset: 0.4, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4212, gauge: 0, icdGroup: "bennett-n" }],
        },
      ],
    },
  ],
};
