import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 重雲 (Chongyun) ★4 氷 / 両手剣
 * 公式仕様 (kqmsim chongyun, Lv10):
 * - E (霊刃・重華積霜): 49F(0.82s) / D・J35F, CD15s (309.67% + A4落剣309.67%＆氷耐性-10%, 氷粒子4)
 * - Q (霊刃・雲開星落): 79F(1.32s) / D64F, CD12s (256.32%×3 / C6:×4)
 * - N1〜N4: 30/36/57/101F (氷付与想定)
 */
function buildChongyunCombos(cons: number): ComboActionDef[] {
  const bladeCount = cons >= 6 ? 4 : 3;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "霊刃・重華積霜 (309.7% + A4落剣309.7%＆氷耐性-10% + 氷粒子4)",
      kind: "skill",
      duration: 0.82,
      cancelDuration: { dash: 0.58, jump: 0.58 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.6, element: "cryo", count: 4 }],
      buffs: [
        {
          id: "chongyun-a4-shred",
          label: "重雲A4: 敵氷耐性-10%",
          target: "party",
          startOffset: 10.5,
          duration: 8,
          stats: { resShred: { cryo: 10 } },
        },
      ],
      hits: [
        { offset: 0.6, label: "重華積霜", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 3.0967, gauge: 2, icdGroup: "none" },
        { offset: 10.7, label: "A4 追氷剣訣", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 3.0967, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `霊刃・雲開星落 (256.3%×${bladeCount})`,
      kind: "burst",
      duration: 1.32,
      cancelDuration: { dash: 1.07, jump: 1.1 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.83, label: "雲開星落", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.5632, gauge: 1, icdGroup: "none", hits: bladeCount, hitInterval: 0.14 },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数 / 氷付与)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.43, label: "氷通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.3838, gauge: 1, icdGroup: "chongyun-n" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.4, label: "氷通常2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.2478, gauge: 1, icdGroup: "chongyun-n" }],
        },
        {
          stepDuration: 0.95,
          hits: [{ offset: 0.68, label: "氷通常3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.5878, gauge: 1, icdGroup: "chongyun-n" }],
        },
        {
          stepDuration: 1.68,
          hits: [{ offset: 0.88, label: "氷通常4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.0009, gauge: 1, icdGroup: "chongyun-n" }],
        },
      ],
    },
  ];
}

export const chongyun: CharacterDef = {
  id: "chongyun",
  name: "重雲",
  enName: "Chongyun",
  element: "cryo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/chongyun.webp",
  energyCost: 40,
  base: { hp: 10983.66, atk: 223.02, def: 648.4, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: buildChongyunCombos(0),
  getCombos: buildChongyunCombos,
};
