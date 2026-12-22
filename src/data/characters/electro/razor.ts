import type { CharacterDef } from "../../../types/sim";

/**
 * レザー (Razor) ★4 雷 / 両手剣
 * 公式仕様 (kqmsim razor, Lv10):
 * - E (一回押し): 70F(1.17s) / D・J31F, CD4.92s(A1適用) (358.56%, 雷粒子3 + C4防御-15%)
 * - hE (長押し): 91F(1.52s) / D・J52F, CD8.2s (531.36%)
 * - Q (雷牙): 63F(1.05s) / D58F / J57F, CD20s (288.0% + 狼魂追撃43.2%×12)
 * - N1〜N4: 45/33/47/116F
 */
export const razor: CharacterDef = {
  id: "razor",
  name: "レザー",
  enName: "Razor",
  element: "electro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/razor.webp",
  energyCost: 80,
  base: { hp: 11962.41, atk: 233.64, def: 750.77, em: 0 },
  ascension: { physicalDmg: 30 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    dmgBonus: slot.constellation >= 1 ? { all: 10 } : {},
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "鋭い爪と蒼雷・一回押し (358.6% + C4敵防御-15% + 雷粒子3)",
      kind: "skill",
      duration: 1.17,
      cancelDuration: { dash: 0.52, jump: 0.52 },
      cooldown: 4.92,
      cdGroup: "skill",
      particles: [{ offset: 0.53, element: "electro", count: 3 }],
      buffs: [
        {
          id: "razor-c4-def",
          label: "レザーC4: 敵防御力-15%",
          target: "party",
          startOffset: 0.53,
          duration: 7,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { defShred: 15 } : {}),
        },
      ],
      hits: [
        { offset: 0.53, label: "鋭い爪と蒼雷", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.5856, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "鋭い爪と蒼雷・長押し (531.4%)",
      kind: "skill",
      duration: 1.52,
      cancelDuration: { dash: 0.87, jump: 0.87 },
      cooldown: 8.2,
      cdGroup: "skill",
      hits: [
        { offset: 0.92, label: "鋭い爪と蒼雷(長押し)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 5.3136, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "雷牙 (288.0% + 狼魂追撃43.2%×12)",
      kind: "burst",
      duration: 1.05,
      cancelDuration: { dash: 0.97, jump: 0.95 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.53, label: "雷牙", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.88, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "razor-q-wolf",
          label: "狼魂追撃",
          startOffset: 1.2,
          interval: 0.9,
          count: 12,
          requiresNormalAttack: true,
          hit: { label: "狼魂", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.72, gauge: 1, icdGroup: "razor-q" },
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.75,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.75,
          hits: [{ offset: 0.42, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7113, gauge: 0, icdGroup: "razor-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.27, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4742, gauge: 0, icdGroup: "razor-n" }],
        },
        {
          stepDuration: 0.78,
          hits: [{ offset: 0.22, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8432, gauge: 0, icdGroup: "razor-n" }],
        },
        {
          stepDuration: 1.93,
          hits: [{ offset: 0.63, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.4272, gauge: 0, icdGroup: "razor-n" }],
        },
      ],
    },
  ],
};
