import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 雷主人公(蛍) (Lumine - Electro) ★5 雷 / 片手剣
 * KQMsim (traveler/common/electro, gender=1) 準拠:
 * - E (雷影剣): 55F (Swap, D/J 42F), CD13.5s, 141.6% + 雷粒子1 + 豊穰の勾玉エネルギー回復12
 * - Q (電光雷轟): 61F (Swap, D 62F, J 61F), CD20s, 80族, 205.92% + 威光の雷59.04%×12 + 全体エネルギー+12 + C2雷耐性-15%
 * - C (重撃): 58F (N1) / Swap・D・J 25F (0.417s), 110.5% + 142.8% (蛍仕様)
 * - N(x) (通常5段): 24/21/27/38/64F (ヒット 16/10/19/23/14F)
 */
function buildLumineElectroCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "雷影剣 (141.6% + 勾玉エネルギー+12 + 雷粒子1)",
      kind: "skill",
      duration: 0.917,
      cancelDuration: { dash: 0.7, jump: 0.7 },
      cooldown: 13.5,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "electro", count: 1 }],
      flatEnergy: [{ offset: 1.0, amount: cons >= 1 ? 12 : 8, target: "party" }],
      hits: [
        { offset: 0.35, label: "雷影剣", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((1.416 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "電光雷轟 (205.9% + 威光の雷×12 + 全体エネルギー+12 + C2雷耐性-15%)",
      kind: "burst",
      duration: 1.017,
      cancelDuration: { dash: 1.033, jump: 1.017 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 2.0, amount: cons >= 6 ? 16 : 12, target: "party" }],
      buffs:
        cons >= 2
          ? [
              {
                id: "lumineelectro-c2-shred",
                label: "雷主人公(蛍)C2: 敵雷耐性-15%",
                target: "party",
                startOffset: 0.617,
                duration: 12,
                stats: { resShred: { electro: 15 } },
              },
            ]
          : undefined,
      hits: [
        { offset: 0.617, label: "電光雷轟", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((2.0592 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "lumineelectro-q-off",
          label: "威光の雷",
          startOffset: 1.5,
          interval: 0.8,
          count: 12,
          requiresNormalAttack: true,
          hit: {
            label: "威光の雷",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: Number((0.5904 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "lumineelectro-q",
          },
        },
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

export const lumineelectro: CharacterDef = {
  id: "lumineelectro",
  name: "雷主人公(蛍)",
  enName: "Lumine (Electro)",
  element: "electro",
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
    goblet: "electroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: buildLumineElectroCombos(0),
  getCombos: buildLumineElectroCombos,
};
