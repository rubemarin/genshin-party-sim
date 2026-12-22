import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 甘雨 (Ganyu) ★5 氷 / 弓
 * KQMsim (ganyu) 準拠:
 * - E (山沢麟跡): 27F (Swap), CD10s (C2は2チャージ), 237.6% + 氷粒子2
 * - Q (降衆天華): 122F (Swap), CD15s, 60族, 126.49%×11 + A4氷ダメ+20% (+C4被ダメ+20%)
 * - C (霜華の矢): 113F (1.883s, D/J 103F=1.717s), 直撃230.4% + 開花391.68% (ICDなし毎回溶解!)
 * - N(x) (通常6段): 19/27/38/37/28/59F
 * - A1: 霜華の矢CR+20%, C1: 敵氷耐性-15%&エネルギー+10, C2: E+1チャージ, C3: Q Lv+3, C4: 被ダメ+20%, C5: E Lv+3
 */
function buildGanyuCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "山沢麟跡 (237.6% + 氷粒子2)",
      kind: "skill",
      duration: 0.45,
      cooldown: cons >= 2 ? 1.0 : 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 2 }],
      hits: [
        { offset: 0.35, label: "山沢麟跡", category: "skill", element: "cryo", scaleStat: "atk", multiplier: Number((2.376 * eMult).toFixed(4)), gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "降衆天華 (126.5%×11 + A4氷ダメ+20% + C4被ダメ+20%)",
      kind: "burst",
      duration: 2.033,
      cancelDuration: { dash: 2.083, jump: 2.083 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "ganyu-a4-cryo",
          label: "甘雨A4: エリア内氷ダメ+20% (C4被ダメ+20%)",
          target: "party",
          startOffset: 0.85,
          duration: 15,
          dynamic: ({ sourceSlot }) => ({
            dmgBonus: { cryo: 20, ...(sourceSlot.constellation >= 4 ? { all: 20 } : {}) },
          }),
        },
      ],
      hits: [
        { offset: 0.85, label: "降衆天華", category: "burst", element: "cryo", scaleStat: "atk", multiplier: Number((1.2649 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "ganyu-q-off",
          label: "甘雨 爆発追撃",
          startOffset: 1.6,
          interval: 1.1,
          count: 10,
          hit: {
            label: "降衆天華 氷柱",
            category: "burst",
            element: "cryo",
            scaleStat: "atk",
            multiplier: Number((1.2649 * qMult).toFixed(4)),
            gauge: 1,
            icdGroup: "ganyu-qoff",
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "霜華の矢 (直撃230.4% + 開花391.7%・ICDなし毎回溶解)",
      kind: "charged",
      duration: 1.883,
      cancelDuration: { dash: 1.717, jump: 1.717 },
      hits: [
        { offset: 1.6, label: "霜華の矢・直撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none" },
        { offset: 1.88, label: "霜華の矢・開花", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 3.9168, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜6段)",
      kind: "normal",
      duration: 0.317,
      hits: [
        { offset: 0.217, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.627, gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.217, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.627, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.233, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.703, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.633,
          hits: [{ offset: 0.333, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.898, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.617,
          hits: [{ offset: 0.433, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.898, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.467,
          hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.954, gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.367, label: "通常6段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.136, gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const ganyu: CharacterDef = {
  id: "ganyu",
  name: "甘雨",
  enName: "Ganyu",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/ganyu.png",
  energyCost: 60,
  base: {
    hp: 9796.73,
    atk: 334.85,
    def: 630.21,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "amosbow",
  defaultArtifactId: "unfinishedreverie",
  defaultMains: {
    sands: "em",
    goblet: "cryoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    categoryCr: { charged: 20 },
    resShred: slot.constellation >= 1 ? { cryo: 15 } : {},
  }),
  constellationEnergy: (cons) => (cons >= 1 ? 10 : 0),
  combos: buildGanyuCombos(0),
  getCombos: buildGanyuCombos,
};
