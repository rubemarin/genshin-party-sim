import type { CharacterDef } from "../../../types/sim";

/**
 * 風主人公 (Traveler Anemo) ★5 風 / 片手剣
 * 公式仕様 (kqmsim traveler/common/anemo, Lv10):
 * - E (旋風の剣・一回押し): 66F(1.10s) / D30F / J31F, CD5s (316.8%, 風粒子2)
 * - hE (旋風の剣・長押し): 1.50s, CD8s (21.6%×2 + 30.24%×4 + 暴風345.6%, 風粒子3.33)
 * - Q (激風の息): 100F(1.67s) / D96F / J96F, CD15s (67.68%×9 + C6風・吸収耐性-20% 10s)
 * - C (重撃): 44F(0.73s) / D20F / J20F (110.5% + 120.0%)
 * - N1〜N5: 17/26/32/39/69F (+ A1最終段風60%)
 * - C2: 元素チャージ効率+16%
 */
export const aetheranemo: CharacterDef = {
  id: "aetheranemo",
  name: "風主人公(空)",
  enName: "Aether (Anemo)",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetheranemo.webp",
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
      duration: 1.1,
      cancelDuration: { dash: 0.5, jump: 0.52 },
      cooldown: 5,
      cdGroup: "skill",
      particles: [{ offset: 0.57, element: "anemo", count: 2 }],
      hits: [
        { offset: 0.57, label: "旋風の剣", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.168, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "旋風の剣・長押し (多段 + 暴風345.6% + 風粒子3.33)",
      kind: "skill",
      duration: 1.5,
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 1.25, element: "anemo", count: 3.33 }],
      hits: [
        { offset: 0.35, label: "旋風 切裂", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.216, gauge: 1, icdGroup: "aetheranemo-e", hits: 2, hitInterval: 0.15 },
        { offset: 0.65, label: "旋風 最大切裂", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.3024, gauge: 1, icdGroup: "aetheranemo-e", hits: 4, hitInterval: 0.15 },
        { offset: 1.25, label: "旋風 最大暴風", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.456, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "激風の息 (67.7%×9 / C6風・吸収耐性-20%)",
      kind: "burst",
      duration: 1.67,
      cancelDuration: { dash: 1.6, jump: 1.6 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "aetheranemo-c6-shred",
          label: "風主人公C6: 風・吸収元素耐性-20%",
          target: "party",
          startOffset: 1.6,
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
        { offset: 1.6, label: "激風の息", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.6768, gauge: 1, icdGroup: "aetheranemo-q" },
      ],
      offFields: [
        {
          id: "aetheranemo-q-off",
          label: "激風の息 追撃",
          startOffset: 2.1,
          interval: 0.5,
          count: 8,
          hit: { label: "激風の息", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.6768, gauge: 1, icdGroup: "aetheranemo-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 120.0%)",
      kind: "charged",
      duration: 0.73,
      cancelDuration: { dash: 0.33, jump: 0.33 },
      hits: [
        { offset: 0.15, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "aetheranemo-c" },
        { offset: 0.33, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2002, gauge: 0, icdGroup: "aetheranemo-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数 + A1最終段風60%)",
      kind: "normal",
      duration: 0.28,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "aetheranemo-n" }],
        },
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8585, gauge: 0, icdGroup: "aetheranemo-n" }],
        },
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.27, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0472, gauge: 0, icdGroup: "aetheranemo-n" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.5, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1526, gauge: 0, icdGroup: "aetheranemo-n" }],
        },
        {
          stepDuration: 1.15,
          hits: [
            { offset: 0.42, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "aetheranemo-n" },
            { offset: 0.45, label: "A1風刃", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6, gauge: 1, icdGroup: "none" },
          ],
        },
      ],
    },
  ],
};
