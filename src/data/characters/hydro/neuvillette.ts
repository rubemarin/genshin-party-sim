import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ヌヴィレット (Neuvillette) ★5 水 / 法器
 * KQMsim (neuvillette) 準拠:
 * - E (涙よ、私は必ずや償おう): 29F (Swap) / 21F (C), CD12s, 23.16%HP + プネウマ37.44%ATK + 水粒子4
 * - Q (海よ、私は帰ってきた): 120F (Swap), CD18s, 70族, 40.06%HP + 激浪16.39%HP×2
 * - C (重撃・衡平な裁量): 3.4s (8ヒット / C6は12ヒット, 14.47%HP×8, 0.36s間隔)
 * - N(x) (通常3段): 29/31/62F
 * - A1: 水反応1〜3層独立乗算1.1/1.25/1.6x, A4: 実HP%水ダメ最大+30%, C1: 登場時+1層, C2: 層毎重撃CD+14%, C3: 通常Lv+3, C5: Q Lv+3, C6: 重撃延長+水流追撃
 */
function buildNeuvilletteCombos(cons: number): ComboActionDef[] {
  const naMult = cons >= 3 ? 1.2118 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;
  const caHits = cons >= 6 ? 12 : 8;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "涙よ、私は必ずや償おう (23.2%HP + 源水の雫3個 + 水粒子4)",
      kind: "skill",
      duration: 0.483,
      cancelDuration: { dash: 0.483, jump: 0.533, walk: 0.683 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.383, element: "hydro", count: 4 }],
      hits: [
        { offset: 0.383, label: "涙よ、私は必ずや償おう", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.23155, gauge: 1, icdGroup: "none" },
        { offset: 1.0, label: "霊息の棘", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 0.3744, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "海よ、私は帰ってきた (40.1%HP + 激浪16.4%HP×2 + 源水の雫6個)",
      kind: "burst",
      duration: 2.0,
      cancelDuration: { dash: 2.117, jump: 2.133, walk: 2.233 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.583, label: "海よ、私は帰ってきた", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.40064 * qMult).toFixed(5)), gauge: 2, icdGroup: "none" },
        { offset: 2.25, label: "激浪(1)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.1639 * qMult).toFixed(5)), gauge: 1, icdGroup: "none" },
        { offset: 2.567, label: "激浪(2)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.1639 * qMult).toFixed(5)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: `重撃・衡平な裁量 (${caHits}ヒット・源水の雫最大3個吸収)`,
      kind: "charged",
      duration: cons >= 6 ? 4.8 : 3.4,
      hits: [
        { offset: 0.45, label: "衡平な裁量", category: "charged", element: "hydro", scaleStat: "hp", multiplier: Number((0.14467 * naMult).toFixed(5)), gauge: 1, icdGroup: "neuv-ca", hits: caHits, hitInterval: 0.36 },
        ...(cons >= 6
          ? [{ offset: 2.0, label: "C6 激流×2", category: "charged" as const, element: "hydro" as const, scaleStat: "hp" as const, multiplier: 0.2, gauge: 1, icdGroup: "neuv-c6", hits: 2, hitInterval: 2.0 }]
          : []),
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段)",
      kind: "normal",
      duration: 0.483,
      hits: [
        { offset: 0.317, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.9824 * naMult).toFixed(4)), gauge: 1, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.483,
          hits: [{ offset: 0.317, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.9824 * naMult).toFixed(4)), gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.517,
          hits: [{ offset: 0.267, label: "通常2段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((0.8324 * naMult).toFixed(4)), gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 1.033,
          hits: [{ offset: 0.533, label: "通常3段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: Number((1.3021 * naMult).toFixed(4)), gauge: 1, icdGroup: "normal" }],
        },
      ],
    },
  ];
}

export const neuvillette: CharacterDef = {
  id: "neuvillette",
  name: "ヌヴィレット",
  enName: "Neuvillette",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/neuvillette.png",
  energyCost: 70,
  base: {
    hp: 14695.09,
    atk: 208.32,
    def: 576.42,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "tomeoftheeternalflow",
  defaultArtifactId: "marechausseehunter",
  defaultMains: {
    sands: "hpPct",
    goblet: "hydroDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "hpPct", "er"],
  passive: () => ({
    // A1(水関連反応1〜3層独立乗算1.1/1.25/1.6x & C1/C2)およびA4(実HP%水ダメ最大+30%)はエンジン側でリアルタイム計算
  }),
  combos: buildNeuvilletteCombos(0),
  getCombos: buildNeuvilletteCombos,
};
