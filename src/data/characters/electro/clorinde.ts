import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * クロリンデ (Clorinde) ★5 雷 / 片手剣
 * KQMsim (clorinde) 準拠:
 * - E (狩夜の巡礼): 25F (Swap) / 31F (N), CD16s, 夜巡り状態(7.5s)開始
 *   ※夜巡り中は N(x) が自動で「馳狩銃撃」(18/17/20F, 76.67%)、E が自動で「貫通の契り」(24F, 49.64%×3 + 雷粒子) へ自動切替
 * - Q (消えゆく残光): 127F, CD15s, 60族, 228.38%×5ヒット + 命の契約120%
 * - C (重撃): 66F (D/J 38F), 253.3%
 * - N(x) (通常5段): 19/12/40/32/60F
 * - A1: 雷反応3層で通常/爆発に実数加算(最大1800 / C2最大2700), A4: 契約増減でCR+10%×2
 * - C1: 夜巡り通常命中で30%×2追撃(1.2s毎), C3: E Lv+3, C4: Qダメ+契約×2%(最大+200%), C5: Q Lv+3, C6: CR+10%/CD+70%
 */
function buildClorindeCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.2118 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "狩夜の巡礼 (夜巡り7.5s開始 / 夜巡り中は自動で「貫通の契り」へ切替)",
      kind: "skill",
      duration: 0.417,
      cancelDuration: { jump: 0.417, walk: 0.533 },
      cooldown: 16,
      cdGroup: "skill",
      hits: [],
    },
    {
      id: "se",
      hidden: true,
      shortLabel: "貫通E",
      name: "貫通の契り (夜巡り中自動切替: 49.64%×3 + 契約全消費 + 雷粒子)",
      kind: "normal",
      duration: 0.4,
      cancelDuration: { dash: 0.417, jump: 0.417, walk: 0.717 },
      particles: [{ offset: 0.2, element: "electro", count: 0.85 }],
      hits: [
        { offset: 0.183, label: "貫通・契り", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.4964 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na", hits: 3, hitInterval: 0.05 },
      ],
    },
    {
      id: "sn",
      hidden: true,
      shortLabel: "銃撃N(x)",
      name: "馳狩銃撃 N(x) (夜巡り中自動切替: 76.67% + 契約35%)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.133, label: "馳狩銃撃", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [
            { offset: 0.133, label: "馳狩銃撃1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
            ...(cons >= 1
              ? [{ offset: 0.16, label: "C1 夜燭の影(×2)", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: 0.6, gauge: 1, icdGroup: "clorinde-c1" }]
              : []),
          ],
        },
        {
          stepDuration: 0.283,
          hits: [
            { offset: 0.133, label: "馳狩銃撃2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
          ],
        },
        {
          stepDuration: 0.333,
          hits: [
            { offset: 0.15, label: "馳狩銃撃3", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
          ],
        },
      ],
    },
    {
      id: "n3se",
      shortLabel: "N3sE",
      name: "夜巡り 馳狩銃撃3発→貫通の契り (1.32s / 契約消費+雷粒子)",
      kind: "normal",
      duration: 1.316,
      particles: [{ offset: 1.116, element: "electro", count: 0.85 }],
      hits: [
        { offset: 0.133, label: "馳狩銃撃1", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
        ...(cons >= 1
          ? [{ offset: 0.16, label: "C1 夜燭の影(×2)", category: "normal" as const, element: "electro" as const, scaleStat: "atk" as const, multiplier: 0.6, gauge: 1, icdGroup: "clorinde-c1" }]
          : []),
        { offset: 0.433, label: "馳狩銃撃2", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
        { offset: 0.733, label: "馳狩銃撃3", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.7667 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na" },
        { offset: 1.099, label: "貫通・契り", category: "normal", element: "electro", scaleStat: "atk", multiplier: Number((0.4964 * eMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-na", hits: 3, hitInterval: 0.05 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "消えゆく残光 (228.4%×5ヒット + 契約120%)",
      kind: "burst",
      duration: 2.117,
      cancelDuration: { dash: 2.117, jump: 2.133, walk: 2.133 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.617, label: "消えゆく残光", category: "burst", element: "electro", scaleStat: "atk", multiplier: Number((2.28384 * qMult).toFixed(4)), gauge: 1, icdGroup: "clorinde-q", hits: 5, hitInterval: 0.1 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (253.3%)",
      kind: "charged",
      duration: 1.1,
      cancelDuration: { dash: 0.633, jump: 0.633 },
      hits: [
        { offset: 0.633, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.533, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段 / 夜巡り中は自動で「馳狩銃撃」へ切替)",
      kind: "normal",
      duration: 0.317,
      hits: [
        { offset: 0.3, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0686, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.3, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0686, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.2,
          hits: [{ offset: 0.2, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0206, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.667,
          hits: [
            { offset: 0.383, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6758, gauge: 0, icdGroup: "none" },
            { offset: 0.533, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6758, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.533,
          hits: [
            { offset: 0.2, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4573, gauge: 0, icdGroup: "none" },
            { offset: 0.3, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4573, gauge: 0, icdGroup: "none" },
            { offset: 0.383, label: "通常4段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4573, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 1.0,
          hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.7793, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const clorinde: CharacterDef = {
  id: "clorinde",
  name: "クロリンデ",
  enName: "Clorinde",
  element: "electro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/clorinde.png",
  energyCost: 60,
  base: {
    hp: 12956.17,
    atk: 337.24,
    def: 783.93,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "absolution",
  defaultArtifactId: "fragmentofharmonicwhimsy",
  defaultMains: {
    sands: "atkPct",
    goblet: "electroDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    // A1(雷反応3層実数加算)およびA4(契約増減CR+10%×2)はエンジン側でリアルタイム計算
    cr: slot.constellation >= 6 ? 10 : 0,
    cd: slot.constellation >= 6 ? 70 : 0,
    ...(slot.constellation >= 4 ? { dmgBonus: { burst: 120 } } : {}), // C4: 契約%×2% (標準契約60〜100%想定、上限200%)
  }),
  combos: buildClorindeCombos(0),
  getCombos: buildClorindeCombos,
};
