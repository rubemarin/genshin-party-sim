import type { CharacterDef } from "../../../types/sim";

/**
 * 風主人公(蛍) (Lumine - Anemo) ★5 風 / 片手剣
 * 公式仕様 (kqmsim traveler/common/anemo, gender=1, Lv10):
 * - E (旋風の剣・一回押し): 60F(1.00s) / D31F / J31F, CD5s (316.8%, 風粒子2)
 * - hE (旋風の剣・長押し): 1.45s, CD8s (21.6%×2 + 30.24%×4 + 暴風345.6%, 風粒子3.33)
 * - Q (激風の息): 95F(1.583s) / D90F / J90F, CD15s (67.68%×9 + C6風・吸収耐性-20% 10s)
 * - C (重撃): 58F(0.967s) / Swap・D・J 25F(0.417s) (110.5% + 142.8% 蛍仕様)
 * - N1〜N5: 24/21/27/38/64F (+ A1最終段風60%, ヒット 21F)
 * - C2: 元素チャージ効率+16%
 */
export const lumineanemo: CharacterDef = {
  id: "lumineanemo",
  name: "風主人公(蛍)",
  enName: "Lumine (Anemo)",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/lumine.png",
  energyCost: 60,
  base: { hp: 10874.91, atk: 212.4, def: 682.52, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  passive: ({ slot }) => ({
    er: slot.constellation >= 2 ? 16 : 0,
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "旋風の剣・一回押し (316.8% + 風粒子2)",
      kind: "skill",
      duration: 1.0,
      cancelDuration: { dash: 0.517, jump: 0.517 },
      cooldown: 5,
      cdGroup: "skill",
      particles: [{ offset: 0.567, element: "anemo", count: 2 }],
      hits: [
        { offset: 0.567, label: "旋風の剣", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.168, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "旋風の剣・長押し (多段 + 暴風345.6% + 風粒子3.33)",
      kind: "skill",
      duration: 1.45,
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 1.25, element: "anemo", count: 3.33 }],
      hits: [
        { offset: 0.35, label: "旋風 切裂", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.216, gauge: 1, icdGroup: "lumineanemo-e", hits: 2, hitInterval: 0.15 },
        { offset: 0.65, label: "旋風 最大切裂", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.3024, gauge: 1, icdGroup: "lumineanemo-e", hits: 4, hitInterval: 0.15 },
        { offset: 1.25, label: "旋風 最大暴風", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.456, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "激風の息 (67.7%×9 / C6風・吸収耐性-20%)",
      kind: "burst",
      duration: 1.583,
      cancelDuration: { dash: 1.5, jump: 1.5 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "lumineanemo-c6-shred",
          label: "風主人公(蛍)C6: 風・吸収元素耐性-20%",
          target: "party",
          startOffset: 1.567,
          duration: 10,
          dynamic: ({ sourceSlot, partyElements }) => {
            if (sourceSlot.constellation < 6) return {};
            const els = partyElements ?? [];
            const resShred: Record<string, number> = { anemo: 20 };
            for (const el of ["pyro", "hydro", "electro", "cryo"] as const) {
              if (els.includes(el)) resShred[el] = 20;
            }
            return { resShred };
          },
        },
      ],
      hits: [
        { offset: 1.567, label: "激風の息", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.6768, gauge: 1, icdGroup: "lumineanemo-q" },
      ],
      offFields: [
        {
          id: "lumineanemo-q-off",
          label: "激風の息 追撃",
          startOffset: 2.067,
          interval: 0.5,
          count: 8,
          hit: { label: "激風の息", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.6768, gauge: 1, icdGroup: "lumineanemo-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 142.8%)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "lumineanemo-c" },
        { offset: 0.417, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "lumineanemo-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数 + A1最終段風60%)",
      kind: "normal",
      duration: 0.4,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.267, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "lumineanemo-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.167, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "lumineanemo-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.317, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "lumineanemo-n" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.383, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1526, gauge: 0, icdGroup: "lumineanemo-n" }],
        },
        {
          stepDuration: 1.067,
          hits: [
            { offset: 0.233, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "lumineanemo-n" },
            { offset: 0.35, label: "A1風刃", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6, gauge: 1, icdGroup: "none" },
          ],
        },
      ],
    },
  ],
};
