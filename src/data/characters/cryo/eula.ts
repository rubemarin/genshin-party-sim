import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * エウルア (Eula) ★5 氷 / 両手剣
 * KQMsim (eula) 準拠:
 * - E (氷潮の渦・一回押し): 29F (Swap/D), CD4s, 263.52% + 氷粒子1.5
 * - hE (氷潮の渦・長押し): 75F (D/J/W), CD10s (C2: 4s), 442.08% + 氷渦の剣172.8%×2 + A1物理362.8% + 物理氷耐性-25% + 氷粒子2.5
 * - Q (氷浪の光剣): 120F (Swap), CD20s, 80族, 初撃442.08% + 7s後光臨の剣(物理2652%相当 / C6: 4500%相当)
 * - C (重撃): 1.0s
 * - N(x) (通常5段): 34/36/56/44/105F
 */
function buildEulaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.2711 : 1.0;
  const lightfallStacks = cons >= 6 ? 25 : 13;
  const lightfallTotal = Number(((7.2556 + 1.4824 * lightfallStacks) * qMult).toFixed(4));

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "氷潮の渦・一回押し (263.5% + 冷酷な心+1 + 氷粒子1.5)",
      kind: "skill",
      duration: 0.483,
      cancelDuration: { dash: 0.483, jump: 0.5 },
      cooldown: 4,
      cdGroup: "skill",
      particles: [{ offset: 0.333, element: "cryo", count: 1.5 }],
      hits: [
        { offset: 0.333, label: "氷潮の渦(一回)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((2.6352 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "氷潮の渦・長押し (物理氷耐性-25% + 氷渦の剣×2 + A1物理 + 氷粒子2.5)",
      kind: "skill",
      duration: 1.25,
      cancelDuration: { dash: 1.25, jump: 1.25, walk: 1.25 },
      cooldown: cons >= 2 ? 4 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.817, element: "cryo", count: 2.5 }],
      buffs: [
        {
          id: "eula-e-shred",
          label: "エウルアhE: 物理・氷耐性-25%",
          target: "party",
          startOffset: 0.817,
          duration: 7,
          stats: { resShred: { physical: 25, cryo: 25 } },
        },
      ],
      hits: [
        { offset: 0.817, label: "氷潮の渦(長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((4.4208 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 1.317, label: "氷渦の剣-1", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((1.728 * eMult).toFixed(4)), gauge: 1, icdGroup: "eula-icewhirl" },
        { offset: 1.533, label: "氷渦の剣-2", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((1.728 * eMult).toFixed(4)), gauge: 1, icdGroup: "eula-icewhirl" },
        { offset: 1.8, label: "A1 残缺光臨の剣", category: "burst", element: "physical", scaleStat: "atk", multiplier: Number((3.6278 * qMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `氷浪の光剣 (初撃442.1%氷 + 7s後 光臨の剣 ${lightfallStacks}層物理)`,
      kind: "burst",
      duration: 2.0,
      cancelDuration: { walk: 1.95 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      reducesCd: { cdGroup: "skill", amount: 10 },
      hits: [
        { offset: 1.667, label: "氷浪の光剣 初撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((4.4208 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "eula-lightfall",
          label: "光臨の剣(物理大爆発)",
          startOffset: 9.0,
          interval: 1.0,
          count: 1,
          hit: { label: `光臨の剣(${lightfallStacks}層)`, category: "burst", element: "physical", scaleStat: "atk", multiplier: lightfallTotal, gauge: 0, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (136%×2)",
      kind: "charged",
      duration: 1.0,
      hits: [
        { offset: 0.45, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.36, gauge: 0, icdGroup: "none" },
        { offset: 0.85, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.36, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.567,
      hits: [
        { offset: 0.5, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7738, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.567,
          hits: [{ offset: 0.5, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7738, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.317, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8493, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.933,
          hits: [
            { offset: 0.417, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1228, gauge: 0, icdGroup: "none" },
            { offset: 0.7, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1228, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.733,
          hits: [{ offset: 0.283, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.2264, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.75,
          hits: [
            { offset: 0.483, label: "通常5段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.419, gauge: 0, icdGroup: "none" },
            { offset: 0.933, label: "通常5段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.419, gauge: 0, icdGroup: "none" },
          ],
        },
      ],
    },
  ];
}

export const eula: CharacterDef = {
  id: "eula",
  name: "エウルア",
  enName: "Eula",
  element: "cryo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/eula.webp",
  energyCost: 80,
  base: { hp: 13225.58, atk: 342.03, def: 750.88, em: 0 },
  ascension: { cd: 38.4 },
  defaultWeaponId: "songofbrokenpines",
  defaultArtifactId: "paleflame",
  defaultMains: { sands: "atkPct", goblet: "physDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 1 ? { dmgBonus: { physical: 30 } } : {}),
    ...(slot.constellation >= 4 ? { dmgBonus: { physical: 30, burst: 25 } } : {}),
  }),
  combos: buildEulaCombos(0),
  getCombos: buildEulaCombos,
};
