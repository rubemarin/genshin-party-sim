import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 夜蘭 (Yelan) ★5 水 / 弓
 * 公式仕様 (kqmsim yelan):
 * - A1: チーム元素種1/2/3/4種でHP上限+6/12/18/30%
 * - A4: 爆発継続中、出場キャラの与ダメ+1%→+50%（平均+28%）
 * - C2: 1.8s毎に追加水矢(14%HP, 1U水付着)
 * - C4: E命中でチーム全員のHP上限+10%×最大4層(+40%, 25s)
 */
function buildYelanCombos(cons: number): ComboActionDef[] {
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "絡み合う命の糸 (40.7%HP + 水粒子4 + C4チームHP最大+40%)",
      kind: "skill",
      duration: 0.67,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.45, element: "hydro", count: 4 }],
      buffs:
        cons >= 4
          ? [
              {
                id: "yelan-c4-hp",
                label: "夜蘭C4: チームHP上限+40%",
                target: "party",
                startOffset: 0.4,
                duration: 25,
                stats: { hpPct: 40 },
              },
            ]
          : undefined,
      hits: [
        { offset: 0.4, label: "命の糸", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.407, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "深謀玲瓏賽 (サイコロ8.77%HP×3×14発 + A4出場ダメ+28% + C2追加水矢)",
      kind: "burst",
      duration: 1.55,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.0, label: "爆発初撃", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1315, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "yelan-dice-1",
          label: "玲瓏一擲(1)",
          startOffset: 2.0,
          interval: 1.0,
          count: 14,
          hit: { label: "玲瓏一擲", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.0877, gauge: 1, icdGroup: "none" },
        },
        {
          id: "yelan-dice-23",
          label: "玲瓏一擲(2-3)",
          startOffset: 2.08,
          interval: 1.0,
          count: 14,
          hit: { label: "玲瓏一擲×2", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1754, gauge: 0, icdGroup: "none" },
        },
        ...(cons >= 2
          ? [
              {
                id: "yelan-c2-arrow",
                label: "C2 追加水矢",
                startOffset: 2.15,
                interval: 2.0,
                count: 7,
                hit: { label: "C2 追加水矢", category: "burst" as const, element: "hydro" as const, scaleStat: "hp" as const, multiplier: 0.14, gauge: 1, icdGroup: "none" },
              },
            ]
          : []),
      ],
    },
  ];
}

export const yelan: CharacterDef = {
  id: "yelan",
  name: "夜蘭",
  enName: "Yelan",
  element: "hydro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/yelan.webp",
  energyCost: 70,
  base: { hp: 14450.17, atk: 243.96, def: 547.98, em: 0 },
  ascension: { cr: 19.2 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "hpPct", "er"],
  passive: ({ partyElements }) => {
    const distinct = new Set(partyElements ?? []).size;
    const hpPct = [0, 6, 12, 18, 30][Math.min(4, distinct)] ?? 18;
    return { hpPct };
  },
  combos: buildYelanCombos(0),
  getCombos: buildYelanCombos,
};
