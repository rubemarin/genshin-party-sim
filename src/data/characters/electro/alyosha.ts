import type { CharacterDef } from "../../../types/sim";

/**
 * アリョーシャ (Alyosha) ★4 雷 / 長柄武器
 * 公式仕様 (kqmsim alyosha, Lv10):
 * - E (一回押し): 30F(0.50s), CD15s (516.10%, 雷粒子5 + 攻撃力&星電導バフ)
 * - hE (長押し): 137F(2.28s), CD15s (645.12%, 雷粒子5 + 攻撃力&星電導バフ)
 * - Q: 52F(0.87s), CD18s (初撃134.93% + 追撃90.40%×7)
 * - C (重撃): 61F(1.02s) / D・J24F (219.47%)
 * - N1〜N4: 18/22/53/56F
 */
export const alyosha: CharacterDef = {
  id: "alyosha",
  name: "アリョーシャ",
  enName: "Alyosha",
  element: "electro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/alyosha.webp",
  energyCost: 70,
  base: { hp: 11200, atk: 245, def: 680, em: 0 },
  ascension: { er: 26.7 },
  enablesStellarConduct: true,
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  passive: ({ stats }) => {
    const bonus = Math.min(70, stats.er * 0.35);
    return { dmgBonus: { skill: bonus, burst: bonus } };
  },
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "元素スキル・一回押し (516.1% + 雷粒子5 + 攻撃力&星電導バフ)",
      kind: "skill",
      duration: 0.5,
      cancelDuration: { dash: 0.47 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "electro", count: 5 }],
      buffs: [
        {
          id: "alyosha-skill-buff",
          label: "アリョーシャ E バフ (攻撃力+50% / 熟知+100 / 星電導+40%)",
          target: "party",
          startOffset: 0.25,
          duration: 16,
          dynamic: ({ sourceSlot }) => ({
            atkPct: sourceSlot.constellation >= 6 ? 50 : 25,
            em: sourceSlot.constellation >= 6 ? 100 : 0,
            stellarConductDmgBonus: sourceSlot.constellation >= 6 ? 40 : 20,
          }),
        },
      ],
      hits: [
        { offset: 0.3, label: "スキル突進", category: "skill", element: "electro", scaleStat: "atk", multiplier: 5.161, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "元素スキル・長押し (645.1% + 雷粒子5 + 攻撃力&星電導バフ)",
      kind: "skill",
      duration: 2.28,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 1.88, element: "electro", count: 5 }],
      buffs: [
        {
          id: "alyosha-skill-buff",
          label: "アリョーシャ E バフ (攻撃力+50% / 熟知+100 / 星電導+40%)",
          target: "party",
          startOffset: 1.88,
          duration: 16,
          dynamic: ({ sourceSlot }) => ({
            atkPct: sourceSlot.constellation >= 6 ? 50 : 25,
            em: sourceSlot.constellation >= 6 ? 100 : 0,
            stellarConductDmgBonus: sourceSlot.constellation >= 6 ? 40 : 20,
          }),
        },
      ],
      hits: [
        { offset: 1.88, label: "スキル長押し", category: "skill", element: "electro", scaleStat: "atk", multiplier: 6.4512, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "元素爆発 (初撃134.9% + 雷追撃90.4%×7)",
      kind: "burst",
      duration: 0.87,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.65, label: "爆発初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 1.3493, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "alyosha-burst-dot",
          label: "トュガーリン追撃",
          startOffset: 1.5,
          interval: 2.0,
          count: 7,
          hit: { label: "トュガーリン", category: "burst", element: "electro", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "alyosha-burst" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (219.5%)",
      kind: "charged",
      duration: 1.02,
      cancelDuration: { dash: 0.4, jump: 0.4 },
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.1947, gauge: 0, icdGroup: "alyosha-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.3,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9452, gauge: 0, icdGroup: "alyosha-n" }],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.23, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.952, gauge: 0, icdGroup: "alyosha-n" }],
        },
        {
          stepDuration: 0.88,
          hits: [
            { offset: 0.28, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6766, gauge: 0, icdGroup: "alyosha-n" },
            { offset: 0.53, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.629, gauge: 0, icdGroup: "alyosha-n" },
          ],
        },
        {
          stepDuration: 0.93,
          hits: [{ offset: 0.3, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4994, gauge: 0, icdGroup: "alyosha-n" }],
        },
      ],
    },
  ],
};
