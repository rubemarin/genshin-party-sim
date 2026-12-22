import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * タルタリヤ (Tartaglia) ★5 水 / 弓
 * KQMsim (tartaglia) 準拠:
 * - E (魔王の武装・荒波): 39F (N/Q/D 19F), CD10s, 129.6% + 双剣状態 + 断流・斬(1.5s毎) + 水粒子4
 * - Q (極悪技・尽滅閃): 遠隔53F (681.1% + エネルギー20返還) / 双剣中自動切替 101F (835.2% + 断流・爆216%)
 * - C (双剣重撃): 52F (D 14F, J 15F), 119%+142% 水
 * - N(x) (双剣6段): 10/11/32/33/22/65F
 */
function buildTartagliaCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.2118 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "魔王の武装・荒波 (129.6% + 双剣状態 + 断流・斬 + 水粒子4)",
      kind: "skill",
      duration: 0.317,
      cancelDuration: { dash: 0.317, jump: 0.35 },
      cooldown: cons >= 1 ? 8 : 10,
      cdGroup: "skill",
      particles: [
        { offset: 1.5, element: "hydro", count: 1 },
        { offset: 4.5, element: "hydro", count: 1 },
        { offset: 7.5, element: "hydro", count: 1 },
        { offset: 10.5, element: "hydro", count: 1 },
      ],
      hits: [
        { offset: 0.267, label: "魔王の武装・荒波", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((1.296 * eMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "tartaglia-riptide",
          label: "断流・斬",
          startOffset: 1.5,
          interval: 1.5,
          count: 5,
          hit: { label: "断流・斬", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((1.19 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "極悪技・尽滅閃 (遠隔681.1%+エネ20返還 / 双剣中は自動近接835.2%+断流爆)",
      kind: "burst",
      duration: 0.883,
      cancelDuration: { dash: 0.9, jump: 0.9 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: [{ offset: 0.5, amount: 20, target: "self" }],
      hits: [
        { offset: 1.167, label: "極悪技・尽滅閃(遠隔)", category: "burst", element: "hydro", scaleStat: "atk", multiplier: Number((6.8112 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "sq",
      hidden: true,
      shortLabel: "近接Q",
      name: "極悪技・尽滅閃・近接 (双剣中自動切替: 835.2% + 断流・爆216%)",
      kind: "burst",
      duration: 1.683,
      cancelDuration: { dash: 1.717, jump: 1.7 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      ...(cons >= 6 ? { reducesCd: { cdGroup: "skill", amount: 15 } } : {}),
      hits: [
        { offset: 1.15, label: "極悪技・尽滅閃(近接)", category: "burst", element: "hydro", scaleStat: "atk", multiplier: Number((8.352 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
        { offset: 1.35, label: "断流・爆", category: "burst", element: "hydro", scaleStat: "atk", multiplier: Number((2.16 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "双剣重撃 (119% + 142% 水)",
      kind: "charged",
      duration: 0.867,
      cancelDuration: { dash: 0.233, jump: 0.25 },
      hits: [
        { offset: 0.233, label: "双剣重撃-1", category: "charged", element: "hydro", scaleStat: "atk", multiplier: Number((1.19 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-ca" },
        { offset: 0.45, label: "双剣重撃-2", category: "charged", element: "hydro", scaleStat: "atk", multiplier: Number((1.42 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-ca" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "双剣通常 N(x) (1〜6段)",
      kind: "normal",
      duration: 0.167,
      hits: [
        { offset: 0.133, label: "双剣N1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.768 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.167,
          hits: [{ offset: 0.133, label: "双剣N1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.768 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" }],
        },
        {
          stepDuration: 0.183,
          hits: [{ offset: 0.1, label: "双剣N2", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.824 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" }],
        },
        {
          stepDuration: 0.533,
          hits: [{ offset: 0.267, label: "双剣N3", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((1.115 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.117, label: "双剣N4", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((1.186 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" }],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.117, label: "双剣N5", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((1.091 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" }],
        },
        {
          stepDuration: 1.083,
          hits: [
            { offset: 0.067, label: "双剣N6-1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.701 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" },
            { offset: 0.333, label: "双剣N6-2", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.747 * eMult).toFixed(4)), gauge: 1, icdGroup: "tartaglia-na" },
          ],
        },
      ],
    },
  ];
}

export const tartaglia: CharacterDef = {
  id: "tartaglia",
  name: "タルタリヤ",
  enName: "Tartaglia",
  element: "hydro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/tartaglia.webp",
  energyCost: 60,
  base: {
    hp: 13103.12,
    atk: 301.36,
    def: 814.67,
    em: 0,
  },
  ascension: {
    hydroDmg: 28.8,
  },
  defaultWeaponId: "polarstar",
  defaultArtifactId: "nymphsdream",
  defaultMains: {
    sands: "atkPct",
    goblet: "hydroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  combos: buildTartagliaCombos(0),
  getCombos: buildTartagliaCombos,
};
