import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ガイア (Kaeya) ★4 氷 / 片手剣
 * 公式仕様 (kqmsim kaeya, Lv10):
 * - E (霜の襲撃): 49F(0.82s) / D25F / J26F, CD6s (344.16%, 氷粒子2.67)
 * - Q (凛冽なる輪舞): 77F(1.28s) / D62F / J61F, CD15s (139.68%×12/C6:×16 + C6エネ+15)
 * - C (重撃): 34F(0.57s) / D25F / J24F (108.8% + 144.5%)
 * - N1〜N5: 21/21/39/38/64F
 */
function buildKaeyaCombos(cons: number): ComboActionDef[] {
  const icicleCount = cons >= 6 ? 16 : 12;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "霜の襲撃 (344.2% + 氷粒子2.67)",
      kind: "skill",
      duration: 0.82,
      cancelDuration: { dash: 0.42, jump: 0.43 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.47, element: "cryo", count: 2.67 }],
      hits: [
        { offset: 0.47, label: "霜の襲撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 3.4416, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `凛冽なる輪舞 (氷柱139.7%×${icicleCount} + C6エネ+15)`,
      kind: "burst",
      duration: 1.28,
      cancelDuration: { dash: 1.03, jump: 1.02 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.88, label: "凛冽なる輪舞 初撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.3968, gauge: 1, icdGroup: "kaeya-q" },
      ],
      offFields: [
        {
          id: "kaeya-q-icicles",
          label: "氷柱回転",
          startOffset: 1.4,
          interval: cons >= 6 ? 0.5 : 0.65,
          count: icicleCount - 1,
          hit: { label: "凛冽なる輪舞 氷柱", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.3968, gauge: 1, icdGroup: "kaeya-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (108.8% + 144.5%)",
      kind: "charged",
      duration: 0.57,
      cancelDuration: { dash: 0.42, jump: 0.4 },
      hits: [
        { offset: 0.27, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.088, gauge: 0, icdGroup: "kaeya-c" },
        { offset: 0.27, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.445, gauge: 0, icdGroup: "kaeya-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.35,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.23, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0625, gauge: 0, icdGroup: "kaeya-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.15, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0217, gauge: 0, icdGroup: "kaeya-n" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.23, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2903, gauge: 0, icdGroup: "kaeya-n" }],
        },
        {
          stepDuration: 0.63,
          hits: [{ offset: 0.38, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4008, gauge: 0, icdGroup: "kaeya-n" }],
        },
        {
          stepDuration: 1.07,
          hits: [{ offset: 0.5, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7442, gauge: 0, icdGroup: "kaeya-n" }],
        },
      ],
    },
  ];
}

export const kaeya: CharacterDef = {
  id: "kaeya",
  name: "ガイア",
  enName: "Kaeya",
  element: "cryo",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/kaeya.webp",
  energyCost: 60,
  base: { hp: 11636.16, atk: 223.02, def: 791.72, em: 0 },
  ascension: { er: 26.67 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 6 ? 15 : 0),
  combos: buildKaeyaCombos(0),
  getCombos: buildKaeyaCombos,
};
