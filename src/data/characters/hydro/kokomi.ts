import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 珊瑚宮心海 (Sangonomiya Kokomi) ★5 水 / 法器
 * KQMsim (kokomi) 準拠:
 * - E (海月の誓い): 61F (D/J 29F), CD20s, 化海月196.5%×7(2s毎水付着) + 水粒子4
 * - Q (海人の羽衣): 76F (Swap), CD18s, 70族, 18.75%HP + 化海月12sリフレッシュ + 羽衣10s状態開始(Nが自動でHP加算&C1魚影付きへ切替)
 * - C (重撃): 62F (D/J 48F), 267.0% 水
 * - N(x) (通常3段): 14/30/60F (Q後10s間は自動で羽衣通常+C1魚影30%HPへ切替)
 * - 固有: 会心率-100%, C1: 羽衣N3で魚影30%HP(水1U), C3: Q Lv+3, C5: E Lv+3, C6: 水ダメ+40%
 */
function buildKokomiCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "海月の誓い (2s毎水付着 + 水粒子4)",
      kind: "skill",
      duration: 1.017,
      cancelDuration: { dash: 0.483, jump: 0.483 },
      cooldown: 20,
      cdGroup: "skill",
      particles: [
        { offset: 2.0, element: "hydro", count: 1 },
        { offset: 4.0, element: "hydro", count: 1 },
        { offset: 6.0, element: "hydro", count: 1 },
        { offset: 8.0, element: "hydro", count: 1 },
      ],
      hits: [
        { offset: 0.4, label: "化海月", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((1.9654 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kokomi-jellyfish",
          label: "化海月 水付着",
          startOffset: 2.0,
          interval: 2.0,
          count: 6,
          hit: { label: "化海月波紋", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((1.9654 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "海人の羽衣 (18.75%HP + 化海月12s更新 + 10s羽衣通常へ自動切替)",
      kind: "burst",
      duration: 1.267,
      cancelDuration: { dash: 1.3, jump: 1.3 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.817, label: "海人の羽衣", category: "burst", element: "hydro", scaleStat: "hp", multiplier: Number((0.18749 * qMult).toFixed(5)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kokomi-jellyfish",
          label: "化海月 (Q延長)",
          startOffset: 2.0,
          interval: 2.0,
          count: 6,
          hit: { label: "化海月波紋", category: "skill", element: "hydro", scaleStat: "atk", multiplier: Number((1.9654 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (267.0% 水1U)",
      kind: "charged",
      duration: 1.033,
      cancelDuration: { dash: 0.8, jump: 0.8 },
      hits: [
        { offset: 0.8, label: "重撃 (水1U)", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.6698, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "sn",
      hidden: true,
      shortLabel: "羽衣N(x)",
      name: "海人の羽衣 通常 N(x) (Q中自動切替: HP加算 + C1魚影30%HP)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.033, label: "羽衣N1", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.145 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.033, label: "羽衣N1", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.145 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" }],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.15, label: "羽衣N2", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.145 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" }],
        },
        {
          stepDuration: 0.433,
          hits: [
            { offset: 0.433, label: "羽衣N3", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.165 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" },
            ...(cons >= 1
              ? [{ offset: 0.45, label: "C1魚影 (水1U)", category: "normal" as const, element: "hydro" as const, scaleStat: "hp" as const, multiplier: 0.3, gauge: 1, icdGroup: "none" }]
              : []),
          ],
        },
      ],
    },
    {
      id: "n3d",
      shortLabel: "N3d",
      name: "海人の羽衣 N3+ダッシュキャンセル (1.50s: 羽衣N1〜N3 + C1魚影)",
      kind: "normal",
      duration: 1.5,
      hits: [
        { offset: 0.033, label: "羽衣N1", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.145 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" },
        { offset: 0.383, label: "羽衣N2", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.145 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" },
        { offset: 1.166, label: "羽衣N3", category: "normal", element: "hydro", scaleStat: "hp", multiplier: Number((0.165 * qMult).toFixed(4)), gauge: 1, icdGroup: "kokomi-na" },
        ...(cons >= 1
          ? [{ offset: 1.183, label: "C1魚影 (水1U)", category: "normal" as const, element: "hydro" as const, scaleStat: "hp" as const, multiplier: 0.3, gauge: 1, icdGroup: "none" }]
          : []),
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段 / Q後10s間は自動で羽衣通常へ切替)",
      kind: "normal",
      duration: 0.233,
      hits: [
        { offset: 0.033, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.23, gauge: 1, icdGroup: "kokomi-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.233,
          hits: [{ offset: 0.033, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.23, gauge: 1, icdGroup: "kokomi-na" }],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.15, label: "通常2段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.11, gauge: 1, icdGroup: "kokomi-na" }],
        },
        {
          stepDuration: 1.0,
          hits: [{ offset: 0.433, label: "通常3段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.7, gauge: 1, icdGroup: "kokomi-na" }],
        },
      ],
    },
  ];
}

export const kokomi: CharacterDef = {
  id: "kokomi",
  name: "珊瑚宮心海",
  enName: "Sangonomiya Kokomi",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/kokomi.png",
  energyCost: 70,
  base: {
    hp: 13470.5,
    atk: 234.39,
    def: 657.11,
    em: 0,
  },
  ascension: {
    hydroDmg: 28.8,
  },
  defaultWeaponId: "nightweaverslookingglass",
  defaultArtifactId: "flowerofparadiselost",
  defaultMains: {
    sands: "hpPct",
    goblet: "hydroDmg",
    circlet: "heal",
  },
  subStatPriority: ["hpPct", "em", "er"],
  passive: ({ slot }) => ({
    cr: -100, // 固有天賦: 会心率-100% / 治癒バフ+25%
    ...(slot.constellation >= 6 ? { dmgBonus: { hydro: 40 } } : {}),
  }),
  combos: buildKokomiCombos(0),
  getCombos: buildKokomiCombos,
};
