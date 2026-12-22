import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * アルベド (Albedo) ★5 岩 / 片手剣
 * KQMsim (albedo) 準拠:
 * - E (創生術・擬似陽華): 31F (Swap, D 29F, J 28F), CD4s, 234.72%ATK + 刹那の花240.48%DEF×8 + 岩粒子4
 * - Q (誕生式・大地の潮): 93F (Swap), CD12s, 40族, 660.96%ATK + 生滅の花129.6%×7 + A4チーム熟知+125
 * - C (重撃): 33F (D/J 20F), 93.5%+118%
 * - N(x) (通常5段): 14/22/32/34/62F
 * - C2: 爆発にDEF×120%加算, C3: E Lv+3, C4: 落下ダメ+30%, C5: Q Lv+3, C6: 結晶シールド中与ダメ+17%
 */
function buildAlbedoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "創生術・擬似陽華 (刹那の花240.5%DEF×8 + 岩粒子4)",
      kind: "skill",
      duration: 0.517,
      cancelDuration: { dash: 0.483, jump: 0.467 },
      cooldown: 4,
      cdGroup: "skill",
      particles: [
        { offset: 2, element: "geo", count: 0.67 },
        { offset: 4.5, element: "geo", count: 0.67 },
        { offset: 7, element: "geo", count: 0.67 },
        { offset: 9.5, element: "geo", count: 0.67 },
        { offset: 12, element: "geo", count: 0.67 },
        { offset: 14.5, element: "geo", count: 0.67 },
      ],
      buffs:
        cons >= 4
          ? [
              {
                id: "albedo-c4-c6",
                label: "アルベドC4/C6: 落下+30% / シールド中与ダメ+17%",
                target: "party",
                startOffset: 0.417,
                duration: 20,
                stats: { dmgBonus: { plunge: 30, ...(cons >= 6 ? { all: 17 } : {}) } },
              },
            ]
          : undefined,
      hits: [
        { offset: 0.417, label: "創生術・擬似陽華", category: "skill", element: "geo", scaleStat: "atk", multiplier: Number((2.3472 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "albedo-e-off",
          label: "刹那の花",
          startOffset: 2.0,
          interval: 2.0,
          count: 8,
          hit: {
            label: "刹那の花",
            category: "skill",
            element: "geo",
            scaleStat: "def",
            multiplier: Number((2.4048 * eMult).toFixed(4)),
            gauge: 1,
            icdGroup: "albedo-off",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "誕生式・大地の潮 (661% + 生滅の花×7 + A4熟知+125)",
      kind: "burst",
      duration: 1.55,
      cancelDuration: { dash: 1.583, jump: 1.567 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.25, label: "誕生式・大地の潮", category: "burst", element: "geo", scaleStat: "atk", multiplier: Number((6.6096 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
        { offset: 2.4, label: "生滅の花", category: "burst", element: "geo", scaleStat: "atk", multiplier: Number((1.296 * qMult).toFixed(4)), gauge: 1, icdGroup: "albedo-q", hits: 7, hitInterval: 0.083 },
      ],
      buffs: [
        {
          id: "albedo-q-buff",
          label: "アルベドA4: チーム熟知+125",
          target: "party",
          startOffset: 0.5,
          duration: 10,
          stats: { em: 125 },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (93.5%+118%)",
      kind: "charged",
      duration: 0.55,
      cancelDuration: { dash: 0.333, jump: 0.333 },
      hits: [
        { offset: 0.333, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.935, gauge: 0, icdGroup: "none" },
        { offset: 0.333, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.18, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7262, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7262, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.183, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7262, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.533,
          hits: [{ offset: 0.283, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.938, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.567,
          hits: [{ offset: 0.283, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.985, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.033,
          hits: [{ offset: 0.45, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.227, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const albedo: CharacterDef = {
  id: "albedo",
  name: "アルベド",
  enName: "Albedo",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/albedo.webp",
  energyCost: 40,
  base: {
    hp: 13225.58,
    atk: 251.14,
    def: 876.15,
    em: 0,
  },
  ascension: {
    geoDmg: 28.8,
  },
  defaultWeaponId: "cinnabarspindle",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
    sands: "defPct",
    goblet: "geoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "defPct"],
  passive: ({ stats, slot }) => ({
    ...(slot.constellation >= 2 ? { flatDmg: { burst: stats.def * 1.2 } } : {}),
  }),
  combos: buildAlbedoCombos(0),
  getCombos: buildAlbedoCombos,
};
