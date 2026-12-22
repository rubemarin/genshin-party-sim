import type { CharacterDef } from "../../../types/sim";

/**
 * ウェンティ (Venti) ★5 風 / 弓
 * 公式仕様 (kqmsim venti, Lv10):
 * - E (高天の歌・一回押し): 22F(0.37s), CD6s, 496.8%, 風粒子3, C2風/物理耐性-12%
 * - hE (高天の歌・長押し): 116F(1.93s), CD15s, 684.0%, 風粒子4
 * - Q (風神の詩): 93F(1.55s), CD15s, 67.68%×16 + 全体エネ+15 + C6風＆吸収耐性-20%
 * - C (狙い撃ち): 94F(1.57s), 223.2%
 * - N1〜N6: 30/38/33/31/22/98F
 */
export const venti: CharacterDef = {
  id: "venti",
  name: "ウェンティ",
  enName: "Venti",
  element: "anemo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/venti.webp",
  energyCost: 60,
  base: { hp: 10531.48, atk: 263.1, def: 668.64, em: 0 },
  ascension: { er: 32 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "高天の歌・一回押し (496.8% + 風粒子3 / C2風・物理耐性-12%)",
      kind: "skill",
      duration: 0.37,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 3 }],
      buffs: [
        {
          id: "venti-c2-shred",
          label: "ウェンティC2: 風・物理耐性-12%",
          target: "party",
          startOffset: 0.35,
          duration: 10,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { resShred: { anemo: 12, physical: 12 } } : {},
        },
      ],
      hits: [
        { offset: 0.35, label: "高天の歌", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 4.968, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "高天の歌・長押し (684.0% + 風粒子4 / C2耐性-12%)",
      kind: "skill",
      duration: 1.93,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 1.2, element: "anemo", count: 4 }],
      buffs: [
        {
          id: "venti-c2-shred",
          label: "ウェンティC2: 風・物理耐性-12%",
          target: "party",
          startOffset: 1.2,
          duration: 10,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { resShred: { anemo: 12, physical: 12 } } : {},
        },
      ],
      hits: [
        { offset: 1.23, label: "高天の歌・長押し", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 6.84, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "風神の詩 (67.7%×16 + 全体エネ+15 / C6風・吸収耐性-20%)",
      kind: "burst",
      duration: 1.55,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 8.0, amount: 15, target: "party" }],
      buffs: [
        {
          id: "venti-c6-shred",
          label: "ウェンティC6: 風・吸収元素耐性-20%",
          target: "party",
          startOffset: 0.85,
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
        { offset: 0.85, label: "風神の詩", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.6768, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "venti-q-off",
          label: "風神の詩 追撃",
          startOffset: 1.2,
          interval: 0.45,
          count: 15,
          hit: { label: "風神の詩 追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.6768, gauge: 1, icdGroup: "venti-qoff" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・フルチャージ狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.57,
      cancelDuration: { dash: 1.43, jump: 1.43 },
      hits: [
        { offset: 1.43, label: "狙い撃ち", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N6 可変段数)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [
            { offset: 0.28, label: "通常1-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4029, gauge: 0, icdGroup: "venti-n" },
            { offset: 0.45, label: "通常1-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4029, gauge: 0, icdGroup: "venti-n" },
          ],
        },
        {
          stepDuration: 0.63,
          hits: [{ offset: 0.32, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8772, gauge: 0, icdGroup: "venti-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.47, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0353, gauge: 0, icdGroup: "venti-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.25, label: "通常4-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5151, gauge: 0, icdGroup: "venti-n" },
            { offset: 0.47, label: "通常4-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5151, gauge: 0, icdGroup: "venti-n" },
          ],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.28, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0013, gauge: 0, icdGroup: "venti-n" }],
        },
        {
          stepDuration: 1.63,
          hits: [{ offset: 0.82, label: "通常6", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4025, gauge: 0, icdGroup: "venti-n" }],
        },
      ],
    },
  ],
};
