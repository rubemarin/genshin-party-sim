import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 草主人公 (Traveler Dendro) ★5 草 / 片手剣
 * KQMsim (traveler/common/dendro) 準拠:
 * - E (草縁剣): 36F (Swap, D/J 29F), CD8s, 414.72% + 草粒子3 (C1エネルギー+3.5)
 * - Q (臥草若化): 57F (Swap), CD20s, 80族, 草蓮灯144.29%×9 (C2で+3s/11回) + A1熟知+60 + C6草ダメ+12%
 * - C (重撃): 44F (D/J 20F), 110.5% + 120.2%
 * - N(x) (通常5段): 17/26/32/39/69F
 */
function buildAetherDendroCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const qTicks = cons >= 2 ? 11 : 9;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "草縁剣 (414.7% + 草粒子3)",
      kind: "skill",
      duration: 0.6,
      cancelDuration: { dash: 0.483, jump: 0.483 },
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 0.467, element: "dendro", count: 3 }],
      hits: [
        { offset: 0.467, label: "草縁剣", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((4.1472 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `臥草若化 (草蓮灯144.3%×${qTicks} + A1熟知+60 + C6草ダメ+12%)`,
      kind: "burst",
      duration: 0.95,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "aetherdendro-a1-c6",
          label: "草主人公 A1熟知+60 & C6草ダメ+12%",
          target: "active",
          startOffset: 0.85,
          duration: cons >= 2 ? 15 : 12,
          dynamic: ({ sourceSlot }) => ({
            em: 60,
            ...(sourceSlot.constellation >= 6 ? { dmgBonus: { dendro: 12 } } : {}),
          }),
        },
      ],
      hits: [],
      offFields: [
        {
          id: "aetherdendro-q-lotus",
          label: "草蓮灯",
          startOffset: 1.5,
          interval: 1.5,
          count: qTicks,
          hit: {
            label: "草蓮灯 攻撃",
            category: "burst",
            element: "dendro",
            scaleStat: "atk",
            multiplier: Number((1.4429 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "aetherdendro-q",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 120.2%)",
      kind: "charged",
      duration: 0.733,
      cancelDuration: { dash: 0.333, jump: 0.333 },
      hits: [
        { offset: 0.15, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.1051, gauge: 0, icdGroup: "none" },
        { offset: 0.333, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2022, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.283,
      hits: [
        { offset: 0.217, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.217, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.217, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8588, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.533,
          hits: [{ offset: 0.267, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0471, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.5, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.152, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.15,
          hits: [{ offset: 0.417, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const aetherdendro: CharacterDef = {
  id: "aetherdendro",
  name: "草主人公(空)",
  enName: "Aether (Dendro)",
  element: "dendro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/aetherdendro.webp",
  energyCost: 80,
  base: {
    hp: 10874.91,
    atk: 212.4,
    def: 682.52,
    em: 0,
  },
  ascension: {
    atkPct: 24,
  },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: {
    sands: "atkPct",
    goblet: "dendroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ stats }) => ({
    dmgBonus: {
      skill: stats.em * 0.15, // A4: 熟知1毎E+0.15%, Q+0.1%
      burst: stats.em * 0.1,
    },
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 3.5 : 0),
  combos: buildAetherDendroCombos(0),
  getCombos: buildAetherDendroCombos,
};
