import type { CharacterDef } from "../../../types/sim";

/**
 * アンバー (Amber) ★4 炎 / 弓
 * 公式仕様 (kqmsim amber, Lv10):
 * - E (爆弾人形): 23F(0.38s) / D・J8F, CD15s(C4:12s 2チャージ) (221.76%, 炎粒子4)
 * - Q (矢の雨): 60F(1.00s) / D57F / J58F, CD12s (50.54%×18 + A1 CR+10% + C6チームATK+15%)
 * - C (狙い撃ち): 96F(1.60s) / D・J86F (223.2%)
 * - N1〜N5: 26/22/37/34/60F
 */
export const amber: CharacterDef = {
  id: "amber",
  name: "アンバー",
  enName: "Amber",
  element: "pyro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/amber.webp",
  energyCost: 40,
  base: { hp: 9461.18, atk: 223.02, def: 600.62, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "pyroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: () => ({
    categoryCr: { burst: 10 },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "爆弾人形 (221.8% + 炎粒子4)",
      kind: "skill",
      duration: 0.38,
      cancelDuration: { dash: 0.13, jump: 0.13 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 4.0, element: "pyro", count: 4 }],
      hits: [
        { offset: 4.0, label: "ウサギ伯爵爆発", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.2176, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "矢の雨 (50.5%×18 + C6チーム攻撃力+15%)",
      kind: "burst",
      duration: 1.0,
      cancelDuration: { dash: 0.95, jump: 0.97 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "amber-c6-atk",
          label: "アンバーC6: チーム全員攻撃力+15%",
          target: "party",
          startOffset: 0.5,
          duration: 10,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { atkPct: 15 } : {}),
        },
      ],
      hits: [
        { offset: 1.2, label: "矢の雨", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 0.5054, gauge: 1, icdGroup: "amber-q", hits: 18, hitInterval: 0.1 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.6,
      cancelDuration: { dash: 1.43, jump: 1.43 },
      hits: [
        { offset: 1.43, label: "狙い撃ち", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.232, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.43,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.23, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.714, gauge: 0, icdGroup: "amber-n" }],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.17, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.714, gauge: 0, icdGroup: "amber-n" }],
        },
        {
          stepDuration: 0.62,
          hits: [{ offset: 0.45, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.918, gauge: 0, icdGroup: "amber-n" }],
        },
        {
          stepDuration: 0.57,
          hits: [{ offset: 0.43, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.935, gauge: 0, icdGroup: "amber-n" }],
        },
        {
          stepDuration: 1.0,
          hits: [{ offset: 0.43, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.173, gauge: 0, icdGroup: "amber-n" }],
        },
      ],
    },
  ],
};
