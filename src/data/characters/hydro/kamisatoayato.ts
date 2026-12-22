import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 神里綾人 (Kamisato Ayato) ★5 水 / 片手剣
 * KQMsim (ayato) 準拠:
 * - E (神里流・鏡花): 21F, CD12s, 滝廻鑑花状態6s開始(Nが自動で瞬水剣23F連続水斬撃へ切替) + 水幻影破裂200.6% + 水粒子4
 * - Q (神里流・水囿): 120F (Swap), CD20s, 80族, 119.62%×10 + 通常ダメ+20%
 * - C (重撃): 53F (D/J 24F), 256.05%
 * - N(x) (通常5段 / E後6s中は自動で瞬水剣へ切替): 瞬水剣 23F/hit
 * - C1: HP50%以下敵へ瞬水剣+40%, C2: 浪閃5層&HP+50%, C3: E Lv+3, C5: Q Lv+3, C6: 初撃450%×2追撃
 */
function buildAyatoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.2118 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "神里流・鏡花 (6s瞬水剣状態開始 / Nが自動で瞬水剣へ切替 + 水粒子4)",
      kind: "skill",
      duration: 0.35,
      cooldown: 12,
      cdGroup: "skill",
      particles: [
        { offset: 1.0, element: "hydro", count: 1.5 },
        { offset: 3.0, element: "hydro", count: 1.5 },
        { offset: 5.0, element: "hydro", count: 1.5 },
      ],
      hits: [
        { offset: 0.8, label: "水幻影破裂", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((2.006 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        ...(cons >= 6
          ? [{ offset: 0.9, label: "C6 追撃×2", category: "normal" as const, element: "hydro" as const, scaleStat: "atk" as const, multiplier: 9.0, gauge: 1, icdGroup: "none" }]
          : []),
      ],
    },
    {
      id: "sn",
      hidden: true,
      shortLabel: "瞬水剣N(x)",
      name: "瞬水剣 N(x) (E中自動切替: 23F/hit 水斬撃)",
      kind: "normal",
      duration: 0.383,
      hits: [
        { offset: 0.083, label: "瞬水剣1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((1.0455 * eMult).toFixed(4)), gauge: 1, icdGroup: "ayato-e" },
      ],
      normalSequence: Array.from({ length: 15 }, (_, idx) => {
        const mults = [1.0455, 1.1645, 1.2835];
        return {
          stepDuration: 0.383,
          hits: [{ offset: 0.083, label: `瞬水剣${(idx % 3) + 1}`, category: "normal" as const, element: "hydro" as const, scaleStat: "atk" as const, multiplier: Number((mults[idx % 3] * eMult).toFixed(4)), gauge: 1, icdGroup: "ayato-e" }],
        };
      }),
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "神里流・水囿 (119.6%×10 + 通常攻撃ダメ+20%)",
      kind: "burst",
      duration: 2.0,
      cancelDuration: { dash: 2.033, jump: 2.033 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "ayato-q-na",
          label: "神里綾人Q: 通常攻撃ダメ+20%",
          target: "active",
          startOffset: 0.85,
          duration: 18,
          stats: { dmgBonus: { normal: 20 } },
        },
      ],
      hits: [
        { offset: 0.85, label: "神里流・水囿", category: "burst", element: "hydro", scaleStat: "atk", multiplier: Number((1.1962 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kamisatoayato-q-off",
          label: "神里綾人 水花剣",
          startOffset: 1.5,
          interval: 1.0,
          count: 10,
          hit: {
            label: "水花剣",
            category: "burst",
            element: "hydro",
            scaleStat: "atk",
            multiplier: Number((1.1962 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "kamisatoayato-qoff",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (256.0%)",
      kind: "charged",
      duration: 0.883,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.5605, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段 / E後6s中は自動で瞬水剣へ切替)",
      kind: "normal",
      duration: 0.25,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8888, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8888, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.3, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.933, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.333, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.158, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [
            { offset: 0.367, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.585, gauge: 0, icdGroup: "none" },
            { offset: 0.417, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.585, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 1.05,
          hits: [{ offset: 0.683, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.464, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const kamisatoayato: CharacterDef = {
  id: "kamisatoayato",
  name: "神里綾人",
  enName: "Kamisato Ayato",
  element: "hydro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/kamisatoayato.webp",
  energyCost: 80,
  base: {
    hp: 13715.42,
    atk: 298.97,
    def: 768.55,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "harangeppakufutsu",
  defaultArtifactId: "heartofdepth",
  defaultMains: {
    sands: "atkPct",
    goblet: "hydroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "hpPct"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 1 ? { dmgBonus: { normal: 20 } } : {}), // C1平均期待値
  }),
  combos: buildAyatoCombos(0),
  getCombos: buildAyatoCombos,
};
