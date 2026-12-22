import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 魈 (Xiao) ★5 風 / 長柄武器
 * KQMsim (xiao) 準拠:
 * - E (風輪両立): 24F (E->E/Q/N) / 35F (Swap), 2チャージ (C1は3チャージ), 455.04% + 風粒子3
 * - Q (靖妖儺舞): 60F (Q->J) / 66F (Swap), CD18s, 70族, 15s落下ダメ+95.2% (C5: 108.85%) + A1漸増
 * - P (高空落下攻撃): 65F (1.083s), 404.02% 風 + 衝突ダメ期待値
 * - C (重撃): 43F (D/J 16F), 216.03%
 * - N(x) (通常6段): 25/22/26/39/24/79F
 */
function buildXiaoCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qBonus = cons >= 5 ? 108.85 : 95.2;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "風輪両立 (455% + 風粒子3 / 2チャージ・C1 3チャージ)",
      kind: "skill",
      duration: 0.4,
      cancelDuration: { dash: 0.583 },
      cooldown: 0.5, // 2〜3チャージ制
      cdGroup: "skill",
      particles: [{ offset: 0.25, element: "anemo", count: 3 }],
      hits: [
        { offset: 0.067, label: "風輪両立", category: "skill", element: "anemo", scaleStat: "atk", multiplier: Number((4.5504 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `靖妖儺舞 (15s落下ダメ+${qBonus.toFixed(1)}% + A1漸増)`,
      kind: "burst",
      duration: 1.0,
      cancelDuration: { dash: 0.983, jump: 1.0 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "xiao-q-buff",
          label: `靖妖儺舞 (落下ダメ+${qBonus.toFixed(1)}%)`,
          target: "self",
          startOffset: 0.2,
          duration: 15,
          stats: { dmgBonus: { plunge: qBonus } },
        },
      ],
      hits: [],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "高空落下攻撃 (404.0% 風 + 衝突ダメ)",
      kind: "normal",
      duration: 1.1,
      cancelDuration: { dash: 1.0, jump: 1.083 },
      hits: [
        { offset: 0.667, label: "落下衝突ダメ", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 0.8088, gauge: 0, icdGroup: "none" },
        { offset: 0.767, label: "靖妖高空落下", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.0402, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (216.0%)",
      kind: "charged",
      duration: 0.717,
      cancelDuration: { dash: 0.267, jump: 0.267 },
      hits: [
        { offset: 0.267, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.1603, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段)",
      kind: "normal",
      duration: 0.417,
      hits: [
        { offset: 0.067, label: "通常1段-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
        { offset: 0.283, label: "通常1段-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.417,
          hits: [
            { offset: 0.067, label: "通常1段-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
            { offset: 0.283, label: "通常1段-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.491, gauge: 1, icdGroup: "xiao-na" },
          ],
        },
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.25, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.017, gauge: 1, icdGroup: "xiao-na" }],
        },
        {
          stepDuration: 0.433,
          hits: [{ offset: 0.25, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.223, gauge: 1, icdGroup: "xiao-na" }],
        },
        {
          stepDuration: 0.65,
          hits: [
            { offset: 0.233, label: "通常4段-1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.672, gauge: 1, icdGroup: "xiao-na" },
            { offset: 0.517, label: "通常4段-2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.672, gauge: 1, icdGroup: "xiao-na" },
          ],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.267, label: "通常5段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.276, gauge: 1, icdGroup: "xiao-na" }],
        },
        {
          stepDuration: 1.317,
          hits: [{ offset: 0.65, label: "通常6段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.71, gauge: 1, icdGroup: "xiao-na" }],
        },
      ],
    },
  ];
}

export const xiao: CharacterDef = {
  id: "xiao",
  name: "魈",
  enName: "Xiao",
  element: "anemo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/xiao.png",
  energyCost: 70,
  base: {
    hp: 12735.75,
    atk: 349.2,
    def: 799.3,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "primordialjadewingedspear",
  defaultArtifactId: "longnightsoath",
  defaultMains: {
    sands: "atkPct",
    goblet: "anemoDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  combos: buildXiaoCombos(0),
  getCombos: buildXiaoCombos,
};
