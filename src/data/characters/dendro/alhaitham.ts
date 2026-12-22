import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * アルハイゼン (Alhaitham) ★5 草 / 片手剣
 * KQMsim (alhaitham) 準拠:
 * - E (共相・イデア模写): 27F (N) / 36F (Swap), CD18s, 初撃(348.48%ATK+278.78%EM) + 3層光幕剣雨×6 + 草粒子5
 * - Q (殊境・顕象結縛): 87F (Swap), CD18s, 70族, 6ヒット (各 218.88%ATK+175.10%EM)
 * - C (重撃): 48F (Swap, D/J 27F), 109.23%×2 草
 * - N(x) (通常5段): 15/22/44/30/67F (琢光鏡中は草付与)
 * - A4: 熟知1毎E/Qダメ+0.1%(最大100%), C2: 熟知+200, C3: E Lv+3, C5: Q Lv+3, C6: CR+10%/CD+70%
 */
function buildAlhaithamCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "共相・イデア模写 (初撃 + 3層光幕剣雨×6 + 草粒子5)",
      kind: "skill",
      duration: 0.45,
      cancelDuration: { dash: 0.55, jump: 0.55 },
      cooldown: cons >= 1 ? 12 : 18,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "dendro", count: 5 }],
      hits: [
        { offset: 0.317, label: "共相・イデア模写", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((3.4848 * eMult).toFixed(4)), emMultiplier: Number((2.78784 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "alhaitham-e-off",
          label: "光幕攻撃(3層剣雨)",
          startOffset: 1.6,
          interval: 1.6,
          count: 6,
          hit: {
            label: "光幕攻撃×3",
            category: "skill",
            element: "dendro",
            scaleStat: "atk",
            multiplier: Number((1.2096 * 3 * eMult).toFixed(4)),
            emMultiplier: Number((2.4192 * 3 * eMult).toFixed(4)),
            gauge: 1,
            icdGroup: "alhaitham-off",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "殊境・顕象結縛 (6連撃 ATK+EM複合)",
      kind: "burst",
      duration: 1.45,
      cancelDuration: { dash: 1.483, jump: 1.517, walk: 1.483 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.567, label: "殊境・顕象結縛", category: "burst", element: "dendro", scaleStat: "atk", multiplier: Number((2.1888 * qMult).toFixed(4)), emMultiplier: Number((1.75104 * qMult).toFixed(4)), gauge: 1, icdGroup: "alhaitham-q", hits: 6, hitInterval: 0.35 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (109.2%×2 草)",
      kind: "charged",
      duration: 0.8,
      cancelDuration: { dash: 0.45, jump: 0.45 },
      hits: [
        { offset: 0.317, label: "重撃-1", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 1.0923, gauge: 1, icdGroup: "alhaitham-ca" },
        { offset: 0.45, label: "重撃-2", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 1.0923, gauge: 1, icdGroup: "alhaitham-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・草付与)",
      kind: "normal",
      duration: 0.25,
      hits: [
        { offset: 0.183, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.979, gauge: 1, icdGroup: "alhaitham-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.183, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.979, gauge: 1, icdGroup: "alhaitham-na" }],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.217, label: "通常2段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.0032, gauge: 1, icdGroup: "alhaitham-na" }],
        },
        {
          stepDuration: 0.733,
          hits: [
            { offset: 0.25, label: "通常3段-1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6756, gauge: 1, icdGroup: "alhaitham-na" },
            { offset: 0.483, label: "通常3段-2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6756, gauge: 1, icdGroup: "alhaitham-na" },
          ],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.35, label: "通常4段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.3198, gauge: 1, icdGroup: "alhaitham-na" }],
        },
        {
          stepDuration: 1.117,
          hits: [{ offset: 0.583, label: "通常5段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.6575, gauge: 1, icdGroup: "alhaitham-na" }],
        },
      ],
    },
  ];
}

export const alhaitham: CharacterDef = {
  id: "alhaitham",
  name: "アルハイゼン",
  enName: "Alhaitham",
  element: "dendro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/alhaitham.webp",
  energyCost: 70,
  base: { hp: 13348.04, atk: 313.32, def: 781.62, em: 0 },
  ascension: { dendroDmg: 28.8 },
  defaultWeaponId: "lightoffoliarincision",
  defaultArtifactId: "gildeddreams",
  defaultMains: { sands: "em", goblet: "dendroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ stats, slot }) => {
    const emBonus = Math.min(100, stats.em * 0.1);
    return {
      em: slot.constellation >= 2 ? 200 : 0,
      dmgBonus: { skill: emBonus, burst: emBonus },
      ...(slot.constellation >= 6 ? { cr: 10, cd: 70 } : {}),
    };
  },
  combos: buildAlhaithamCombos(0),
  getCombos: buildAlhaithamCombos,
};
