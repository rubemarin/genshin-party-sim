import type { CharacterDef } from "../../../types/sim";

/**
 * ミカ (Mika) ★4 氷 / 長柄武器
 * 公式仕様 (kqmsim mika, Lv10):
 * - E (一回押し): 37F(0.62s) / D34F, CD15s (120.96%, 氷粒子4 + 物理ダメ+30% / C6物理会心ダメ+60%)
 * - hE (長押し): 46F(0.77s) / D30F, CD15s (151.2% + 破片45.36%×3, 氷粒子4)
 * - Q (スカイフェザーソング): 59F(0.98s), CD18s (全体回復 + C4エネ+15)
 * - C (重撃): 61F(1.02s) / D26F (222.87%)
 * - N1〜N5: 23/19/34/32/63F
 */
export const mika: CharacterDef = {
  id: "mika",
  name: "ミカ",
  enName: "Mika",
  element: "cryo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/mika.webp",
  energyCost: 70,
  base: { hp: 12506.15, atk: 223.02, def: 713.23, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "heal" },
  subStatPriority: ["er", "hpPct", "cr"],
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "スターフロストスワール (121% + 氷粒子4 + 物理ダメ+30% / C6物理会心ダメ+60%)",
      kind: "skill",
      duration: 0.62,
      cancelDuration: { dash: 0.57, jump: 0.58 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 4 }],
      buffs: [
        {
          id: "mika-e-phys",
          label: "ミカE: 物理ダメ+30〜40% & C6物理会心ダメ+60%",
          target: "active",
          startOffset: 0.35,
          duration: 12,
          dynamic: ({ sourceSlot }) => ({
            dmgBonus: { physical: sourceSlot.constellation >= 6 ? 40 : 30 },
            ...(sourceSlot.constellation >= 6 ? { cd: 60 } : {}),
          }),
        },
      ],
      hits: [
        { offset: 0.28, label: "スターフロストスワール", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.2096, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "スターフロストスワール・長押し (151.2% + 破片45.4%×3 + 氷粒子4)",
      kind: "skill",
      duration: 0.77,
      cancelDuration: { dash: 0.5, jump: 0.5 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 4 }],
      buffs: [
        {
          id: "mika-e-phys",
          label: "ミカE: 物理ダメ+30〜40% & C6物理会心ダメ+60%",
          target: "active",
          startOffset: 0.35,
          duration: 12,
          dynamic: ({ sourceSlot }) => ({
            dmgBonus: { physical: sourceSlot.constellation >= 6 ? 40 : 30 },
            ...(sourceSlot.constellation >= 6 ? { cd: 60 } : {}),
          }),
        },
      ],
      hits: [
        { offset: 0.2, label: "氷星信標", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.512, gauge: 1, icdGroup: "none" },
        { offset: 0.45, label: "氷星破片", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.4536, gauge: 1, icdGroup: "mika-e", hits: 3, hitInterval: 0.1 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "スカイフェザーソング (全体回復 + C4エネ+15)",
      kind: "burst",
      duration: 0.98,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (222.9%)",
      kind: "charged",
      duration: 1.02,
      cancelDuration: { dash: 0.43, jump: 0.43 },
      hits: [
        { offset: 0.43, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.2287, gauge: 0, icdGroup: "mika-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.38,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.33, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8552, gauge: 0, icdGroup: "mika-n" }],
        },
        {
          stepDuration: 0.32,
          hits: [{ offset: 0.23, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8204, gauge: 0, icdGroup: "mika-n" }],
        },
        {
          stepDuration: 0.57,
          hits: [{ offset: 0.27, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0774, gauge: 0, icdGroup: "mika-n" }],
        },
        {
          stepDuration: 0.53,
          hits: [
            { offset: 0.25, label: "通常4-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5459, gauge: 0, icdGroup: "mika-n" },
            { offset: 0.4, label: "通常4-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5459, gauge: 0, icdGroup: "mika-n" },
          ],
        },
        {
          stepDuration: 1.05,
          hits: [{ offset: 0.5, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.401, gauge: 0, icdGroup: "mika-n" }],
        },
      ],
    },
  ],
};
