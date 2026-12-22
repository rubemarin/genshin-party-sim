import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ナヒーダ (Nahida) ★5 草 / 法器
 * KQMsim (nahida) 準拠:
 * - E (一回押し): 25F (Swap), CD5s, 177.12% + 蘊種印25s + C2防御-30% + 草粒子3×3
 * - hE (長押し): 57F (Swap), CD6s, 234.72% + 蘊種印25s + C2防御-30% + 草粒子3×3
 * - Q (心景幻成): 111F (Swap), CD13.5s, 50族, 熟知最大+250
 * - C (重撃): 65F (D/J/Swap 21F), 237.6% 草
 * - N(x) (通常4段): 30/22/38/71F
 * - A4: 熟知200超過分でEダメ最大+80%・CR最大+24%, C2: 敵防御-30%, C3: E Lv+3, C4: 熟知+100〜160
 */
function buildNahidaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "所聞遍計・一回押し (蘊種印25s + 滅浄三業 + 草粒子)",
      kind: "skill",
      duration: 0.417,
      cancelDuration: { dash: 0.45, jump: 0.433 },
      cooldown: 5,
      cdGroup: "skill",
      particles: [
        { offset: 2.5, element: "dendro", count: 3 },
        { offset: 9.5, element: "dendro", count: 3 },
        { offset: 16.5, element: "dendro", count: 3 },
      ],
      buffs: [
        {
          id: "nahida-seed",
          label: "ナヒーダ 蘊種印 (反応トリガー 2.5s ICD 滅浄三業 1.5U草 / C2防御-30%)",
          target: "party",
          startOffset: 0.217,
          duration: 25,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { defShred: 30 } : {}),
        },
      ],
      hits: [
        { offset: 0.217, label: "スキル一回押し", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((1.7712 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "所聞遍計・長押し (234.7% + 蘊種印25s + 滅浄三業)",
      kind: "skill",
      duration: 0.95,
      cancelDuration: { dash: 0.983, jump: 1.033 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [
        { offset: 2.5, element: "dendro", count: 3 },
        { offset: 9.5, element: "dendro", count: 3 },
        { offset: 16.5, element: "dendro", count: 3 },
      ],
      buffs: [
        {
          id: "nahida-seed",
          label: "ナヒーダ 蘊種印 (反応トリガー 2.5s ICD 滅浄三業 1.5U草 / C2防御-30%)",
          target: "party",
          startOffset: 0.5,
          duration: 25,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { defShred: 30 } : {}),
        },
      ],
      hits: [
        { offset: 0.5, label: "スキル長押し", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((2.3472 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "心景幻成 (出場キャラ熟知最大+250)",
      kind: "burst",
      duration: 1.85,
      cooldown: 13.5,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "nahida-q-em",
          label: "ナヒーダQ: 熟知バフ (+250)",
          target: "party",
          startOffset: 0.8,
          duration: 18,
          dynamic: ({ sourceStats }) => ({
            em: Math.min(250, Math.round(sourceStats.em * 0.25)),
          }),
        },
      ],
      hits: [],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (237.6% 草)",
      kind: "charged",
      duration: 1.083,
      cancelDuration: { dash: 0.35, jump: 0.35 },
      hits: [
        { offset: 0.75, label: "重撃", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 2.376, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.5,
      hits: [
        { offset: 0.383, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.7254, gauge: 1, icdGroup: "nahida-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.383, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.7254, gauge: 1, icdGroup: "nahida-na" }],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.25, label: "通常2段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6656, gauge: 1, icdGroup: "nahida-na" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.433, label: "通常3段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.826, gauge: 1, icdGroup: "nahida-na" }],
        },
        {
          stepDuration: 1.183,
          hits: [{ offset: 0.667, label: "通常4段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.0512, gauge: 1, icdGroup: "nahida-na" }],
        },
      ],
    },
  ];
}

export const nahida: CharacterDef = {
  id: "nahida",
  name: "ナヒーダ",
  enName: "Nahida",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/nahida.webp",
  energyCost: 50,
  base: { hp: 10360.04, atk: 298.97, def: 630.21, em: 0 },
  ascension: { em: 115.2 },
  defaultWeaponId: "athousandfloatingdreams",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "em", goblet: "dendroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ stats, slot }) => {
    const over = Math.max(0, stats.em + (slot.constellation >= 4 ? 100 : 0) - 200);
    return {
      em: slot.constellation >= 4 ? 100 : 0,
      dmgBonus: { skill: Math.min(80, over * 0.1) },
      categoryCr: { skill: Math.min(24, over * 0.03) },
    };
  },
  combos: buildNahidaCombos(0),
  getCombos: buildNahidaCombos,
};
