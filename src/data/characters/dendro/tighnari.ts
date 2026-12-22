import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ティナリ (Tighnari) ★5 草 / 弓
 * KQMsim (tighnari) 準拠:
 * - E (識果の種): 21F (Swap) / 20F (C), CD12s, 269.28% + 草粒子3.5 + 花筐の矢3回チャージ短縮
 * - Q (造生・蔓纏の矢): 115F (Swap), CD12s, 40族, 100.12%×6 + 追撃122.36%×6 + C4熟知+120
 * - C (花筐の矢): 通常2.92s / E後3回は自動で高速チャージ(0.90s, 花筐157% + 蔵蘊69.48%×4 / C6は5本)へ切替
 * - N(x) (通常4段): 26/23/37/68F
 * - A1: 熟知+50, A4: 熟知毎重撃/爆発ダメ+0.06%(最大60%), C1: 重撃CR+15%, C2: 草ダメ+20%, C3: Q Lv+3, C4: 味方熟知+120, C5: E Lv+3, C6: チャージ短縮&蔵蘊+1本
 */
function buildTighnariCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;
  const clusterCount = cons >= 6 ? 5 : 4;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "識果の種 (269.3% + 草粒子3.5 + 花筐の矢3回高速チャージ)",
      kind: "skill",
      duration: 0.35,
      cancelDuration: { dash: 0.383, jump: 0.383 },
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "dendro", count: 3.5 }],
      hits: [
        { offset: 0.35, label: "識果の種", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((2.6928 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "造生・蔓纏の矢 (100.1%×6 + 122.4%×6 + C4熟知+120)",
      kind: "burst",
      duration: 1.917,
      cancelDuration: { dash: 1.95 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "tighnari-c4-em",
          label: "ティナリC4: チーム熟知+120",
          target: "party",
          startOffset: 0.85,
          duration: 8,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { em: 120 } : {}),
        },
      ],
      hits: [
        { offset: 1.867, label: "蔓纏の矢", category: "burst", element: "dendro", scaleStat: "atk", multiplier: Number((1.00116 * qMult).toFixed(4)), gauge: 1, icdGroup: "tigh-q", hits: 6, hitInterval: 0.05 },
        { offset: 2.45, label: "次級蔓纏の矢", category: "burst", element: "dendro", scaleStat: "atk", multiplier: Number((1.22364 * qMult).toFixed(4)), gauge: 1, icdGroup: "tigh-q", hits: 6, hitInterval: 0.08 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: `花筐の矢 (157% + 蔵蘊の矢69.5%×${clusterCount} / E後3回は自動高速チャージ)`,
      kind: "charged",
      duration: cons >= 6 ? 2.1 : 2.917,
      cancelDuration: { dash: cons >= 6 ? 2.0 : 2.8, jump: cons >= 6 ? 2.0 : 2.8 },
      hits: [
        { offset: cons >= 6 ? 1.9 : 2.7, label: "花筐の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 1.5696, gauge: 1, icdGroup: "none" },
        { offset: cons >= 6 ? 2.1 : 2.9, label: "蔵蘊の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 0.6948, gauge: 1, icdGroup: "tigh-ca", hits: clusterCount, hitInterval: 0.08 },
      ],
    },
    {
      id: "c_fast",
      hidden: true,
      shortLabel: "高速C",
      name: `花筐の矢・高速 (E後自動切替: 157% + 蔵蘊の矢×${clusterCount})`,
      kind: "charged",
      duration: cons >= 6 ? 0.7 : 0.9,
      cancelDuration: { dash: cons >= 6 ? 0.6 : 0.8, jump: cons >= 6 ? 0.6 : 0.8 },
      hits: [
        { offset: cons >= 6 ? 0.55 : 0.75, label: "花筐の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 1.5696, gauge: 1, icdGroup: "none" },
        { offset: cons >= 6 ? 0.7 : 0.9, label: "蔵蘊の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 0.6948, gauge: 1, icdGroup: "tigh-ca", hits: clusterCount, hitInterval: 0.08 },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.433,
      hits: [
        { offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.88, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.233, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.88, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.383,
          hits: [{ offset: 0.2, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.82, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.617,
          hits: [
            { offset: 0.217, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.52, gauge: 0, icdGroup: "none" },
            { offset: 0.417, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.52, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 1.133,
          hits: [{ offset: 0.467, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.36, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const tighnari: CharacterDef = {
  id: "tighnari",
  name: "ティナリ",
  enName: "Tighnari",
  element: "dendro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/tighnari.webp",
  energyCost: 40,
  base: {
    hp: 10849.88,
    atk: 267.88,
    def: 630.21,
    em: 0,
  },
  ascension: {
    dendroDmg: 28.8,
  },
  defaultWeaponId: "hunterspath",
  defaultArtifactId: "wandererstroupe",
  defaultMains: {
    sands: "em",
    goblet: "dendroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ stats, slot }) => ({
    em: 50,
    dmgBonus: {
      charged: Math.min(60, stats.em * 0.06),
      burst: Math.min(60, stats.em * 0.06),
      ...(slot.constellation >= 2 ? { dendro: 20 } : {}),
    },
    ...(slot.constellation >= 1 ? { categoryCr: { charged: 15 } } : {}),
  }),
  combos: buildTighnariCombos(0),
  getCombos: buildTighnariCombos,
};
