import type { CharacterDef } from "../../../types/sim";

/**
 * 辛炎 (Xinyan) ★4 炎 / 両手剣
 * 公式仕様 (kqmsim xinyan, Lv10):
 * - E (情熱の薙ぎ払い): 62F(1.03s) / D54F / J53F, CD18s (305.28% + Lv3継続炎60.48%×6 + 炎粒子4 + A4物理+15% / C4物理耐性-15%)
 * - Q (反逆の弾き): 86F(1.43s), CD15s (物理613.44% + 炎72%×7, C2物理CR+100%)
 * - N1〜N4: 33/39/64/94F
 */
export const xinyan: CharacterDef = {
  id: "xinyan",
  name: "辛炎",
  enName: "Xinyan",
  element: "pyro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/xinyan.webp",
  energyCost: 60,
  base: { hp: 11201.16, atk: 248.5, def: 798.55, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "atkPct", goblet: "pyroDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 2 ? { categoryCr: { burst: 100 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "情熱の薙ぎ払い (305.3% + 炎継続60.5%×6 + A4物理+15%/C4物理耐性-15% + 炎粒子4)",
      kind: "skill",
      duration: 1.03,
      cancelDuration: { dash: 0.9, jump: 0.88 },
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.25, element: "pyro", count: 4 }],
      buffs: [
        {
          id: "xinyan-a4-c4",
          label: "辛炎 A4物理ダメ+15% / C4物理耐性-15%",
          target: "party",
          startOffset: 0.25,
          duration: 12,
          dynamic: ({ sourceSlot }) => ({
            dmgBonus: { physical: 15 },
            resShred: sourceSlot.constellation >= 4 ? { physical: 15 } : {},
          }),
        },
      ],
      hits: [
        { offset: 0.25, label: "情熱の薙ぎ払い", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.0528, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "xinyan-e-dot",
          label: "Lv.3シールド炎波",
          startOffset: 2.0,
          interval: 2.0,
          count: 6,
          hit: { label: "炎波", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.6048, gauge: 1, icdGroup: "xinyan-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "反逆の弾き (物理613.4% + 炎継続72%×7 / C2物理確定会心)",
      kind: "burst",
      duration: 1.43,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.37, label: "反逆の弾き(物理)", category: "burst", element: "physical", scaleStat: "atk", multiplier: 6.1344, gauge: 0, icdGroup: "none" },
        { offset: 0.95, label: "反逆の弾き(炎継続)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 0.72, gauge: 1, icdGroup: "xinyan-q", hits: 7, hitInterval: 0.25 },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.55,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.42, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.513, gauge: 0, icdGroup: "xinyan-n" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.45, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.462, gauge: 0, icdGroup: "xinyan-n" }],
        },
        {
          stepDuration: 1.07,
          hits: [{ offset: 0.78, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.887, gauge: 0, icdGroup: "xinyan-n" }],
        },
        {
          stepDuration: 1.57,
          hits: [{ offset: 0.58, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.2899, gauge: 0, icdGroup: "xinyan-n" }],
        },
      ],
    },
  ],
};
