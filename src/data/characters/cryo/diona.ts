import type { CharacterDef } from "../../../types/sim";

/**
 * ディオナ (Diona) ★4 氷 / 弓
 * 公式仕様 (kqmsim diona, Lv10):
 * - E (一回押し): 16F(0.27s) / D・J11F, CD6s (75.46%×2 + 氷粒子1.6)
 * - hE (長押し): 29F(0.48s), CD15s (75.46%×5 + 氷粒子4 + シールド)
 * - Q (特製スピリッツ): 41F(0.68s), CD20s (144% + 継続94.75%×6 + C1エネ+15 + C6熟知+200)
 * - C (狙い撃ち): 94F(1.57s), 223.2%
 * - N1〜N5: 30/21/44/21/73F
 */
export const diona: CharacterDef = {
  id: "diona",
  name: "ディオナ",
  enName: "Diona",
  element: "cryo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/diona.webp",
  energyCost: 80,
  base: { hp: 9569.93, atk: 212.4, def: 600.62, em: 0 },
  ascension: { cryoDmg: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["er", "hpPct"],
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "フリーズキャッツクロー・一回押し (75.5%×2 + 氷粒子1.6)",
      kind: "skill",
      duration: 0.27,
      cancelDuration: { dash: 0.18, jump: 0.18 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "cryo", count: 1.6 }],
      hits: [
        { offset: 0.35, label: "キャッツクロー", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.7546, gauge: 1, icdGroup: "diona-e", hits: 2, hitInterval: 0.08 },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "フリーズキャッツクロー・長押し (75.5%×5 + シールド + 氷粒子4)",
      kind: "skill",
      duration: 0.48,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.55, element: "cryo", count: 4 }],
      hits: [
        { offset: 0.55, label: "キャッツクロー(長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.7546, gauge: 1, icdGroup: "diona-e", hits: 5, hitInterval: 0.08 },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "特製スピリッツ (144% + 継続94.8%×6 + C1エネ+15 + C6熟知+200)",
      kind: "burst",
      duration: 0.68,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.68, label: "特製スピリッツ", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.44, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "diona-q-dot",
          label: "氷気酒霧エリア",
          startOffset: 2.0,
          interval: 2.0,
          count: 6,
          hit: { label: "氷気酒霧", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0.9475, gauge: 1, icdGroup: "diona-q" },
        },
      ],
      buffs: [
        {
          id: "diona-q-buff",
          label: "ディオナC6: HP50%超で熟知+200",
          target: "active",
          startOffset: 0.5,
          duration: 12,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { em: 200 } : {}),
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.57,
      cancelDuration: { dash: 1.43, jump: 1.43 },
      hits: [
        { offset: 1.43, label: "狙い撃ち", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.32, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.714, gauge: 0, icdGroup: "diona-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.18, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.663, gauge: 0, icdGroup: "diona-n" }],
        },
        {
          stepDuration: 0.73,
          hits: [{ offset: 0.35, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.901, gauge: 0, icdGroup: "diona-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.17, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.85, gauge: 0, icdGroup: "diona-n" }],
        },
        {
          stepDuration: 1.22,
          hits: [{ offset: 0.63, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0625, gauge: 0, icdGroup: "diona-n" }],
        },
      ],
    },
  ],
};
