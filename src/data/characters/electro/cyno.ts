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
  // C1: Q発動後10秒間（末途の眼発動でリフレッシュ）通常攻撃速度+20% (KQMsim cons.go 準拠)
  const spd = cons >= 1 ? 1.2 : 1.0;
  const f = (frames: number) => Number((frames / 60 / spd).toFixed(3));
  const fRaw = (frames: number) => Number((frames / 60).toFixed(3));
  const n1Dur = f(16);
  const n2Dur = f(31);
  const n3Dur = f(41);
  const n4Dur = f(27);
  const n5Dur = f(62);
  const n5DashDur = Number((f(40) + fRaw(20)).toFixed(3)); // N5 hitmark(40F/spd) + Dash(20F)
  const n5dDur = Number((n1Dur + n2Dur + n3Dur + n4Dur + n5DashDur).toFixed(3));
  const seDur = 0.567;

  const makeN5dHits = (baseOffset = 0) => [
    { offset: Number((baseOffset + f(12)).toFixed(3)), label: "冥祭N1", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
    { offset: Number((baseOffset + n1Dur + f(14)).toFixed(3)), label: "冥祭N2", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((1.63 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
    { offset: Number((baseOffset + n1Dur + n2Dur + f(18)).toFixed(3)), label: "冥祭N3", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((2.068 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
    { offset: Number((baseOffset + n1Dur + n2Dur + n3Dur + f(5)).toFixed(3)), label: "冥祭N4-1", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((1.022 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
    { offset: Number((baseOffset + n1Dur + n2Dur + n3Dur + f(14)).toFixed(3)), label: "冥祭N4-2", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((1.022 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
    { offset: Number((baseOffset + n1Dur + n2Dur + n3Dur + n4Dur + f(40)).toFixed(3)), label: "冥祭N5", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((2.567 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
  ];

  const makeSeHits = (baseOffset: number, stellar: boolean) => [
    { offset: Number((baseOffset + 0.467).toFixed(3)), label: "秘儀・冥途渡し (末路)", category: "skill" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: Number((2.8224 * eMult).toFixed(4)), customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none" },
    stellar
      ? { offset: Number((baseOffset + 0.467).toFixed(3)), label: "渡荒の雷 (星電導)", category: "stellarConduct" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: 2.0, gauge: 0, icdGroup: "none", hits: 3, hitInterval: 0.02, stellarType: "conduct" as const }
      : { offset: Number((baseOffset + 0.467).toFixed(3)), label: "渡荒の雷 (A1×3)", category: "skill" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: 1.0, gauge: 1, icdGroup: "cyno-a1", hits: 3, hitInterval: 0.02 },
  ];

  const n5dn3Start = Number((n5dDur + n1Dur + n2Dur + n3Dur).toFixed(3));
  const n5dn2Start = Number((n5dDur + n1Dur + n2Dur).toFixed(3));

  const makeN5dN3sE = (stellar: boolean): ComboActionDef => ({
    id: stellar ? "n5dn3se_stellar" : "n5dn3se",
    ...(stellar ? { hidden: true } : {}),
    shortLabel: stellar ? "N5dN3sE(星電導)" : "N5dN3sE",
    name: `冥祭 N5d + N3 + 強化sE (${Number((n5dn3Start + seDur).toFixed(2))}s / 雷粒子1.5${stellar ? "・星電導" : ""})`,
    kind: "normal",
    duration: Number((n5dn3Start + seDur).toFixed(3)),
    particles: [{ offset: Number((n5dn3Start + 0.467).toFixed(3)), element: "electro", count: 1.5 }],
    hits: [
      ...makeN5dHits(0),
      { offset: Number((n5dDur + f(12)).toFixed(3)), label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      { offset: Number((n5dDur + n1Dur + f(14)).toFixed(3)), label: "冥祭N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.63 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      { offset: Number((n5dDur + n1Dur + n2Dur + f(18)).toFixed(3)), label: "冥祭N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((2.068 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      ...makeSeHits(n5dn3Start, stellar),
    ],
  });

  const makeN5dN2sE = (stellar: boolean): ComboActionDef => ({
    id: stellar ? "n5dn2se_stellar" : "n5dn2se",
    ...(stellar ? { hidden: true } : {}),
    shortLabel: stellar ? "N5dN2sE(星電導)" : "N5dN2sE",
    name: `冥祭 N5d + N2 + 強化sE (${Number((n5dn2Start + seDur).toFixed(2))}s / 雷粒子1.5${stellar ? "・星電導" : ""})`,
    kind: "normal",
    duration: Number((n5dn2Start + seDur).toFixed(3)),
    particles: [{ offset: Number((n5dn2Start + 0.467).toFixed(3)), element: "electro", count: 1.5 }],
    hits: [
      ...makeN5dHits(0),
      { offset: Number((n5dDur + f(12)).toFixed(3)), label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      { offset: Number((n5dDur + n1Dur + f(14)).toFixed(3)), label: "冥祭N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.63 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      ...makeSeHits(n5dn2Start, stellar),
    ],
  });

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "秘儀・律淵渡魂 (234.7% + 雷粒子3 / Q中は自動で素の冥途渡しへ切替)",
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
      id: "e_burst",
      hidden: true,
      shortLabel: "冥途E(素)",
      name: "秘儀・冥途渡し (Q中末途なし: 282.2% + 雷粒子1.5)",
      kind: "skill",
      duration: seDur,
      cancelDuration: { dash: 0.5, jump: 0.517 },
      cooldown: 3.0,
      cdGroup: "skill",
      particles: [{ offset: 0.467, element: "electro", count: 1.5 }],
      hits: [
        { offset: 0.467, label: "秘儀・冥途渡し", category: "skill", element: "electro", scaleStat: "atk", multiplier: Number((2.8224 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "sE",
      name: "強化スキル・冥途渡し(末路) (末路282.2%+35% + 渡荒の雷×3 + 雷粒子1.5 / 星電導編成は自動変換)",
      kind: "skill",
      duration: seDur,
      cancelDuration: { dash: 0.5, jump: 0.517 },
      cooldown: 3.0,
      cdGroup: "skill",
      particles: [{ offset: 0.467, element: "electro", count: 1.5 }],
      hits: makeSeHits(0, false),
    },
    {
      id: "se_stellar",
      hidden: true,
      shortLabel: "sE(星電導)",
      name: "強化スキル・冥途渡し(星電導) (自動切替: 末路 + 渡荒の雷星電導×3 + 雷粒子1.5)",
      kind: "skill",
      duration: seDur,
      cancelDuration: { dash: 0.5, jump: 0.517 },
      cooldown: 3.0,
      cdGroup: "skill",
      particles: [{ offset: 0.467, element: "electro", count: 1.5 }],
      hits: makeSeHits(0, true),
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "聖儀・煢狼の行進 (啓途誓使18s開始 / N・Eが自動で強化版へ切替)",
      kind: "burst",
      duration: 1.4,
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
      duration: 1.4,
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
      id: "n5d",
      shortLabel: "N5d",
      name: `冥祭通常5段+ダッシュキャンセル (${cons >= 1 ? "C1攻速+20%適用: " : ""}${Number(n5dDur.toFixed(2))}s)`,
      kind: "normal",
      duration: n5dDur,
      hits: makeN5dHits(0),
    },
    makeN5dN3sE(false),
    makeN5dN3sE(true),
    makeN5dN2sE(false),
    makeN5dN2sE(true),
    {
      id: "sn",
      hidden: true,
      shortLabel: "冥祭N(x)",
      name: "冥祭通常 N(x) (Q中自動切替: 1〜5段 雷元素)",
      kind: "normal",
      duration: n1Dur,
      hits: [
        { offset: f(12), label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
      ],
      normalSequence: [
        {
          stepDuration: n1Dur,
          hits: [{ offset: f(12), label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.5475 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
        {
          stepDuration: n2Dur,
          hits: [{ offset: f(14), label: "冥祭N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.63 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
        {
          stepDuration: n3Dur,
          hits: [{ offset: f(18), label: "冥祭N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((2.068 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
        },
        {
          stepDuration: n4Dur,
          hits: [
            { offset: f(5), label: "冥祭N4-1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.022 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
            { offset: f(14), label: "冥祭N4-2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((1.022 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" },
          ],
        },
        {
          stepDuration: n5Dur,
          hits: [{ offset: f(40), label: "冥祭N5", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((2.567 * qMult).toFixed(4)), gauge: 1, icdGroup: "cyno-na" }],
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
