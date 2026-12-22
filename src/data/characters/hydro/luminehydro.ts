import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 水主人公(蛍) (Lumine - Hydro) ★5 水 / 片手剣
 * KQMsim (traveler/common/hydro, gender=1) 準拠:
 * - E (水紋の剣): 43F (Swap, D 41F, J 40F), CD10s, ヒット 26F, 340.7% + プネウマ59.04% + 水粒子3
 * - Q (昇流統水): 76F (Swap, D/J 77F), CD20s, 80族, 初撃 36F, 183.36%×4 (C2で6ヒット)
 * - C (重撃): 58F (N1) / Swap・D・J 25F (0.417s), 110.5% + 142.8% (蛍仕様)
 * - N(x) (通常5段): 24/21/27/38/64F (ヒット 16/10/19/23/14F)
 */
function buildLumineHydroCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const qHits = cons >= 2 ? 6 : 4;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "水紋の剣 (340.7% + 霊息の棘 + 水粒子3)",
      kind: "skill",
      duration: 0.717,
      cancelDuration: { dash: 0.683, jump: 0.667, walk: 0.733 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.433, element: "hydro", count: 3 }],
      hits: [
        { offset: 0.433, label: "水紋の剣", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((3.407 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 1.167, label: "霊息の棘", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((0.5904 * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `昇流統水 (183.4%×${qHits}ヒット)`,
      kind: "burst",
      duration: 1.267,
      cancelDuration: { dash: 1.283, jump: 1.283, walk: 1.3 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.6, label: "昇流統水", category: "burst", element: "hydro", scaleStat: "atk", multiplier: Number((1.8336 * qMult).toFixed(4)), gauge: 1, icdGroup: "luminehydro-q", hits: qHits, hitInterval: 0.5 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (110.5% + 142.8%)",
      kind: "charged",
      duration: 0.967,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.417 },
      hits: [
        { offset: 0.233, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.105, gauge: 0, icdGroup: "none" },
        { offset: 0.417, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.428, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.267, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.267, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8789, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.167, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8588, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.317, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0471, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.383, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.152, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 1.067,
          hits: [{ offset: 0.233, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3991, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const luminehydro: CharacterDef = {
  id: "luminehydro",
  name: "水主人公(蛍)",
  enName: "Lumine (Hydro)",
  element: "hydro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/lumine.png",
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
    goblet: "hydroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 1 ? 6 : 0), // C1: 源水の雫回収でエネルギー回復
  combos: buildLumineHydroCombos(0),
  getCombos: buildLumineHydroCombos,
};
