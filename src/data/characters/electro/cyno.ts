import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * セノ (Cyno) ★5 雷 / 長柄武器
 * KQMsim (cyno) 準拠:
 * - E (秘儀・律淵渡魂): 42F (Swap, D 31F, J 32F), CD7.5s, 234.72% + 雷粒子3
 *   ※Q中(18s)は自動で「秘儀・冥途渡し(末路)」(33F, CD3s, 282.24%+35% + 渡荒の雷×3 + 雷粒子1.5)へ自動切替（星電導編成時は渡荒の雷が星電導反応ダメージ化）
 * - Q (聖儀・煢狼の行進): 83F (Swap), CD20s, 80族, 啓途誓使状態18s開始 (星電導編成時は熟知+200バフも自動付与)
 * - C (重撃): 61F (D/J 24F), 241.91%
 * - N(x) (通常4段 / Q中は自動で冥祭通常5段へ切替): 16/31/41/27/62F
 * - A4: 通常+150%EM / 渡荒+250%EM, C2: 雷ダメ+50%, C3: Q Lv+3, C4: 味方エネルギー+15, C5: E Lv+3
 */
function buildCynoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "秘儀・律淵渡魂 (234.7% + 雷粒子3 / Q中は自動で「冥途渡し・末路」へ切替)",
      kind: "skill",
      duration: 0.7,
      cancelDuration: { dash: 0.517, jump: 0.533 },
      cooldown: 7.5,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "electro", count: 3 }],
      hits: [
        { offset: 0.35, label: "秘儀・律淵渡魂", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((2.3472 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      hidden: true,
      shortLabel: "冥途E(末路)",
      name: "秘儀・冥途渡し (Q中自動切替: 末路282.2%+35% + 渡荒の雷×3 + 雷粒子1.5)",
      kind: "skill",
      duration: 0.55,
      cancelDuration: { dash: 0.5, jump: 0.517 },
      cooldown: 2.5,
      cdGroup: "skill",
      particles: [{ offset: 0.467, element: "electro", count: 1.5 }],
      hits: [
        { offset: 0.467, label: "秘儀・冥途渡し (末路)", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((2.8224 * eMult).toFixed(4)), customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none" },
        { offset: 0.65, label: "渡荒の雷 (A1×3)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.0, gauge: 1, icdGroup: "cyno-a1", hits: 3, hitInterval: 0.1 },
      ],
    },
    {
      id: "se_stellar",
      hidden: true,
      shortLabel: "冥途E(星電導)",
      name: "秘儀・冥途渡し・星電導 (自動切替: 末路 + 渡荒の雷星電導×3 + 雷粒子1.5)",
      kind: "skill",
      duration: 0.55,
      cancelDuration: { dash: 0.5, jump: 0.517 },
      cooldown: 2.5,
      cdGroup: "skill",
      particles: [{ offset: 0.467, element: "electro", count: 1.5 }],
      hits: [
        { offset: 0.467, label: "秘儀・冥途渡し (末路)", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((2.8224 * eMult).toFixed(4)), customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none" },
        { offset: 0.65, label: "渡荒の雷 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 2.0, gauge: 0, icdGroup: "none", hits: 3, hitInterval: 0.1, stellarType: "conduct" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "聖儀・煢狼の行進 (啓途誓使18s開始 / N・Eが自動で強化版へ切替)",
      kind: "burst",
      duration: 1.383,
      cancelDuration: { dash: 1.4, jump: 1.433 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [],
    },
    {
      id: "q_stellar",
      hidden: true,
      shortLabel: "Q(星電導)",
      name: "聖儀・煢狼の行進・星電導 (自動切替: 熟知+200 & 渡荒星電導+600%EM加算)",
      kind: "burst",
      duration: 1.383,
      cancelDuration: { dash: 1.4, jump: 1.433 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "cyno-stellar-em",
          label: "セノ星電導強化: 熟知+200 & 渡荒星電導+600%EM実数加算",
          target: "self",
          startOffset: 0.2,
          duration: 18,
          dynamic: ({ sourceStats }) => ({
            em: 200,
            flatDmg: {
              stellarConduct: (sourceStats.em + 200) * 6.0,
            },
          }),
        },
      ],
      hits: [],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (241.9%)",
      kind: "charged",
      duration: 1.017,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.4191, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "sn",
      hidden: true,
      shortLabel: "冥祭N(x)",
      name: "冥祭通常 N(x) (Q中自動切替: 1〜5段 雷元素)",
      kind: "normal",
      duration: 0.267,
      hits: [
        { offset: 0.2, label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.267,
          hits: [{ offset: 0.2, label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.233, label: "冥祭N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.63 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
        {
          stepDuration: 0.683,
          hits: [{ offset: 0.3, label: "冥祭N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((2.068 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
        {
          stepDuration: 0.45,
          hits: [
            { offset: 0.083, label: "冥祭N4-1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.022 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
            { offset: 0.233, label: "冥祭N4-2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.022 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
          ],
        },
        {
          stepDuration: 1.033,
          hits: [{ offset: 0.667, label: "冥祭N5", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((2.567 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段 / Q中は自動で冥祭通常5段へ切替)",
      kind: "normal",
      duration: 0.25,
      hits: [
        { offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9737, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9737, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.283, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9473, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [
            { offset: 0.217, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5793, gauge: 0, icdGroup: "none" },
            { offset: 0.367, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5793, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.967,
          hits: [{ offset: 0.45, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5002, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const cyno: CharacterDef = {
  id: "cyno",
  name: "セノ",
  enName: "Cyno",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/cyno.webp",
  energyCost: 80,
  base: {
    hp: 12490.83,
    atk: 318.11,
    def: 859.24,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "staffofthescarletsands",
  defaultArtifactId: "thunderingfury",
  defaultMains: {
    sands: "em",
    goblet: "electroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ stats, slot }) => ({
    em: 100, // Q中熟知+100
    dmgBonus: slot.constellation >= 2 ? { electro: 50 } : {}, // C2: 雷ダメ+50%
    flatDmg: { normal: stats.em * 1.5, skill: stats.em * 2.5 }, // A4: 通常+150%EM, 渡荒+250%EM
  }),
  combos: buildCynoCombos(0),
  getCombos: buildCynoCombos,
};
