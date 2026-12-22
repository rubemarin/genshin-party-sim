import type { CharacterDef } from "../../../types/sim";

/**
 * 綺良々 (Kirara) ★4 草 / 片手剣
 * 公式仕様 (kqmsim kirara, Lv10):
 * - E (一回押し): 33F(0.55s), CD8s (187.2% + シールド + 草粒子3 + C6全元素ダメ+12%)
 * - hE (短長押しネコ箱): 72F(1.20s), CD9s (60.48%×2 + 259.2%, 草粒子4 + C6全元素ダメ+12%)
 * - Q (サプライズ特別配送): 57F(0.95s) / D・J52F, CD15s (1026.43% + ニャルダモン64.15%×6 + C6全元素ダメ+12%)
 * - C (重撃): 37F(0.62s), 44.23% + 88.47%×2
 * - N1〜N4: 20/28/54/60F
 */
export const kirara: CharacterDef = {
  id: "kirara",
  name: "綺良々",
  enName: "Kirara",
  element: "dendro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/kirara.webp",
  energyCost: 60,
  base: { hp: 12179.9, atk: 223.02, def: 546.02, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["hpPct", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "にゃんにゃん町飛脚(一回押し: 187.2% + シールド + 草粒子3 + C6全ダメ+12%)",
      kind: "skill",
      duration: 0.55,
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 0.23, element: "dendro", count: 3 }],
      buffs: [
        {
          id: "kirara-c6-dmg",
          label: "綺良々C6: チーム全元素ダメ+12%",
          target: "party",
          startOffset: 0.25,
          duration: 15,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { dmgBonus: { all: 12 } } : {}),
        },
      ],
      hits: [
        { offset: 0.23, label: "にゃんにゃん町飛脚", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.872, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "にゃんにゃん町飛脚(短長押し: ネコ箱突進+爪撃 + 草粒子4)",
      kind: "skill",
      duration: 1.2,
      cooldown: 9,
      cdGroup: "skill",
      particles: [{ offset: 0.8, element: "dendro", count: 4 }],
      buffs: [
        {
          id: "kirara-c6-dmg",
          label: "綺良々C6: チーム全元素ダメ+12%",
          target: "party",
          startOffset: 0.3,
          duration: 15,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { dmgBonus: { all: 12 } } : {}),
        },
      ],
      hits: [
        { offset: 0.35, label: "ネコ箱突進", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 0.6048, gauge: 1, icdGroup: "kirara-e", hits: 2, hitInterval: 0.25 },
        { offset: 0.8, label: "ひっかきフィニッシュ", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.592, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "秘法・サプライズ特別配送 (1026.4% + ニャルダモン64.2%×6 + C6全ダメ+12%)",
      kind: "burst",
      duration: 0.95,
      cancelDuration: { dash: 0.87, jump: 0.87 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "kirara-c6-dmg",
          label: "綺良々C6: チーム全元素ダメ+12%",
          target: "party",
          startOffset: 0.63,
          duration: 15,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 6 ? { dmgBonus: { all: 12 } } : {}),
        },
      ],
      hits: [
        { offset: 0.63, label: "特別配送便", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 10.2643, gauge: 2, icdGroup: "none" },
        { offset: 3.0, label: "ニャルダモン", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 0.6415, gauge: 1, icdGroup: "kirara-q", hits: 6, hitInterval: 0.2 },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (44.2% + 88.5%×2)",
      kind: "charged",
      duration: 0.62,
      hits: [
        { offset: 0.33, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.4423, gauge: 0, icdGroup: "kirara-c" },
        { offset: 0.45, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.8847, gauge: 0, icdGroup: "kirara-c" },
        { offset: 0.62, label: "重撃 3", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.8847, gauge: 0, icdGroup: "kirara-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9469, gauge: 0, icdGroup: "kirara-n" }],
        },
        {
          stepDuration: 0.47,
          hits: [{ offset: 0.3, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9163, gauge: 0, icdGroup: "kirara-n" }],
        },
        {
          stepDuration: 0.9,
          hits: [
            { offset: 0.28, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5025, gauge: 0, icdGroup: "kirara-n" },
            { offset: 0.65, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7538, gauge: 0, icdGroup: "kirara-n" },
          ],
        },
        {
          stepDuration: 1.0,
          hits: [{ offset: 0.65, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4484, gauge: 0, icdGroup: "kirara-n" }],
        },
      ],
    },
  ],
};
