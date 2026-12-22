import type { CharacterDef } from "../../../types/sim";

/**
 * イアンサ (Iansan) ★4 雷 / 長柄武器
 * 公式仕様 (kqmsim iansan, Lv10):
 * - E (サンダーボルト・スプリント): 33F(0.55s) / D27F, CD16s (515.52%, 雷粒子4)
 * - Q (力の三原則): 41F(0.68s), CD18s (774.72% + 攻撃力実数最大690/C5:810 + C2攻撃+30% + C6全ダメ+25%)
 * - C (重撃/迅速突進): 31F(0.52s) / D21F (166.43% 雷)
 * - N1〜N3: 21/25/53F
 */
export const iansan: CharacterDef = {
  id: "iansan",
  name: "イアンサ",
  enName: "Iansan",
  element: "electro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/iansan.webp",
  energyCost: 70,
  base: { hp: 10657.42, atk: 257, def: 638.16, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: { sands: "atkPct", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: () => ({
    atkPct: 20, // A1: 強化トレーニング(攻撃力+20%)
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "サンダーボルト・スプリント (515.5% + 雷粒子4)",
      kind: "skill",
      duration: 0.55,
      cancelDuration: { dash: 0.45 },
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "electro", count: 4 }],
      hits: [
        { offset: 0.15, label: "サンダーボルト・スプリント", category: "skill", element: "electro", scaleStat: "atk", multiplier: 5.1552, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "力の三原則 (774.7% + 攻撃力最大690/C5:810 / C2攻撃+30% / C6全ダメ+25%)",
      kind: "burst",
      duration: 0.68,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.63, label: "力の三原則", category: "burst", element: "electro", scaleStat: "atk", multiplier: 7.7472, gauge: 2, icdGroup: "none" },
      ],
      buffs: [
        {
          id: "iansan-q-buff",
          label: "イアンサ Q攻撃力バフ(最大690/C5:810) / C2攻撃+30% / C6全ダメ+25%",
          target: "active",
          startOffset: 0.5,
          duration: 15,
          dynamic: ({ sourceStats, sourceSlot }) => {
            const isC5 = sourceSlot.constellation >= 5;
            const cap = isC5 ? 810 : 690;
            const ratio = isC5 ? 0.315 : 0.27;
            return {
              atkFlat: Math.min(cap, sourceStats.atk * ratio),
              ...(sourceSlot.constellation >= 2 ? { atkPct: 30 } : {}),
              ...(sourceSlot.constellation >= 6 ? { dmgBonus: { all: 25 } } : {}),
            };
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "迅速突進・重撃 (166.4% 雷)",
      kind: "charged",
      duration: 0.52,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      hits: [
        { offset: 0.42, label: "迅速突進", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.6643, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.35,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.23, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9286, gauge: 0, icdGroup: "iansan-n" }],
        },
        {
          stepDuration: 0.42,
          hits: [{ offset: 0.12, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8453, gauge: 0, icdGroup: "iansan-n" }],
        },
        {
          stepDuration: 0.88,
          hits: [{ offset: 0.37, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2728, gauge: 0, icdGroup: "iansan-n" }],
        },
      ],
    },
  ],
};
