import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * エミリエ (Emilie) ★5 草 / 長柄武器
 * KQMsim (emilie) 準拠:
 * - 通常4段: 20/19/40/70F, 重撃: 39F (180.54%)
 * - E (ルミドゥースの瓶): 34F (Swap), CD14s, 設置84.74% + ウーシア69.34%, Lv2瓶 151.2%×2 (1.5s毎×11) + A1浸漬清露600%×4 + 草粒子5
 * - Q (香りの演出): 105F (Swap), CD13.5s, 50族, Lv3 390.96%×4 (C4は8発) + Lv2瓶再召喚
 * - A4: 燃焼敵へATK1000毎+15%(最大+36%), C1: E/清露ダメ+20%, C2: 草耐性-30%, C3: E Lv+3, C4: Q継続+2s&間隔短縮, C5: Q Lv+3
 */
function buildEmilieCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.18 : 1.0;
  const qMult = cons >= 5 ? 1.18 : 1.0;
  const qHits = cons >= 4 ? 8 : 4;
  const qInterval = cons >= 4 ? 0.4 : 0.7;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "ルミドゥースの瓶 (Lv2 151.2%×2×11 + A1清露600%×4 + 草粒子5)",
      kind: "skill",
      duration: 0.567,
      cancelDuration: { dash: 0.383, jump: 0.4, walk: 0.617 },
      cooldown: 14,
      cdGroup: "skill",
      particles: [
        { offset: 2.0, element: "dendro", count: 1 },
        { offset: 5.0, element: "dendro", count: 1 },
        { offset: 8.0, element: "dendro", count: 1 },
        { offset: 11.0, element: "dendro", count: 1 },
        { offset: 14.0, element: "dendro", count: 1 },
      ],
      hits: [
        { offset: 0.617, label: "瓶設置", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((0.84744 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 1.033, label: "霊息の棘", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((0.69336 * eMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
      buffs: [
        {
          id: "emilie-c2-shred",
          label: "エミリエC2: 敵草耐性-30%",
          target: "party",
          startOffset: 0.617,
          duration: 18,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { resShred: { dendro: 30 } } : {},
        },
      ],
      offFields: [
        {
          id: "emilie-lv2",
          label: "ルミドゥースLv2",
          startOffset: 1.8,
          interval: 1.5,
          count: 11,
          hit: { label: "清露の香×2", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((3.024 * eMult).toFixed(4)), gauge: 1, icdGroup: "emilie-e" },
        },
        {
          id: "emilie-a1",
          label: "A1 浸漬清露 (600%)",
          startOffset: 3.8,
          interval: 3.4,
          count: cons >= 1 ? 5 : 4,
          hit: { label: "浸漬清露 (A1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 6.0, gauge: 0, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `香りの演出 (Lv3 391%×${qHits}発 + Lv2瓶再召喚 + A1清露)`,
      kind: "burst",
      duration: 1.75,
      cancelDuration: { dash: 1.617, jump: 1.633, walk: 1.6 },
      cooldown: 13.5,
      cdGroup: "burst",
      usesBurstEnergy: true,
      particles: [
        { offset: 4.5, element: "dendro", count: 1 },
        { offset: 7.5, element: "dendro", count: 1 },
        { offset: 10.5, element: "dendro", count: 1 },
        { offset: 13.5, element: "dendro", count: 1 },
        { offset: 16.5, element: "dendro", count: 1 },
      ],
      hits: [
        { offset: 1.2, label: "ルミドゥースLv3", category: "burst", element: "dendro", scaleStat: "atk", multiplier: Number((3.9096 * qMult).toFixed(4)), gauge: 1, icdGroup: "emilie-q", hits: qHits, hitInterval: qInterval },
      ],
      buffs: [
        {
          id: "emilie-c2-shred",
          label: "エミリエC2: 敵草耐性-30%",
          target: "party",
          startOffset: 1.2,
          duration: 18,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { resShred: { dendro: 30 } } : {},
        },
      ],
      offFields: [
        {
          id: "emilie-lv2",
          label: "ルミドゥースLv2 (Q引継)",
          startOffset: 4.2,
          interval: 1.5,
          count: 11,
          hit: { label: "清露の香×2", category: "skill", element: "dendro", scaleStat: "atk", multiplier: Number((3.024 * eMult).toFixed(4)), gauge: 1, icdGroup: "emilie-e" },
        },
        {
          id: "emilie-a1",
          label: "A1 浸漬清露 (600%)",
          startOffset: 5.2,
          interval: 3.4,
          count: cons >= 1 ? 5 : 4,
          hit: { label: "浸漬清露 (A1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 6.0, gauge: 0, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (180.5%)",
      kind: "charged",
      duration: 0.65,
      cancelDuration: { dash: 0.433, jump: 0.433, walk: 0.833 },
      hits: [
        {
          offset: 0.433,
          label: "重撃",
          category: "charged",
          element: cons >= 6 ? "dendro" : "physical",
          scaleStat: "atk",
          multiplier: cons >= 6 ? 4.8054 : 1.8054,
          gauge: cons >= 6 ? 1 : 0,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.333,
      hits: [
        { offset: 0.183, label: "通常1段", category: "normal", element: cons >= 6 ? "dendro" : "physical", scaleStat: "atk", multiplier: cons >= 6 ? 3.9599 : 0.9599, gauge: cons >= 6 ? 1 : 0, icdGroup: "emilie-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.333,
          hits: [{ offset: 0.183, label: "通常1段", category: "normal", element: cons >= 6 ? "dendro" : "physical", scaleStat: "atk", multiplier: cons >= 6 ? 3.9599 : 0.9599, gauge: cons >= 6 ? 1 : 0, icdGroup: "emilie-na" }],
        },
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.267, label: "通常2段", category: "normal", element: cons >= 6 ? "dendro" : "physical", scaleStat: "atk", multiplier: cons >= 6 ? 3.8875 : 0.8875, gauge: cons >= 6 ? 1 : 0, icdGroup: "emilie-na" }],
        },
        {
          stepDuration: 0.667,
          hits: [{ offset: 0.55, label: "通常3段", category: "normal", element: cons >= 6 ? "dendro" : "physical", scaleStat: "atk", multiplier: cons >= 6 ? 4.1722 : 1.1722, gauge: cons >= 6 ? 1 : 0, icdGroup: "emilie-na" }],
        },
        {
          stepDuration: 1.167,
          hits: [{ offset: 0.567, label: "通常4段", category: "normal", element: cons >= 6 ? "dendro" : "physical", scaleStat: "atk", multiplier: cons >= 6 ? 4.4846 : 1.4846, gauge: cons >= 6 ? 1 : 0, icdGroup: "emilie-na" }],
        },
      ],
    },
  ];
}

export const emilie: CharacterDef = {
  id: "emilie",
  name: "エミリエ",
  enName: "Emilie",
  element: "dendro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/emilie.png",
  energyCost: 50,
  base: {
    hp: 13568.47,
    atk: 334.85,
    def: 730.13,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "lumidouceelegy",
  defaultArtifactId: "unfinishedreverie",
  defaultMains: {
    sands: "atkPct",
    goblet: "dendroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ stats, slot }) => ({
    dmgBonus: {
      all: Math.min(36, (stats.atk / 1000) * 15), // A4: 燃焼敵へ最大+36%
      skill: slot.constellation >= 1 ? 20 : 0, // C1: スキル&清露ダメ+20%
    },
  }),
  combos: buildEmilieCombos(0),
  getCombos: buildEmilieCombos,
};
