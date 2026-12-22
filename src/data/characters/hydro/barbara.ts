import type { CharacterDef } from "../../../types/sim";

/**
 * バーバラ (Barbara) ★4 水 / 法器
 * 公式仕様 (kqmsim barbara, Lv10):
 * - E (公演、開始♪): 53F(0.88s) / D4F / J5F, CD32s(C2:27.2s) (105.12%×2 + C2出場キャラ水ダメ+15%)
 * - Q (シャイニングミラクル♪): 141F(2.35s), CD20s (全体大回復)
 * - C (重撃): 55F(0.92s), 299.23%
 * - N1〜N4: 15/21/22/57F
 */
export const barbara: CharacterDef = {
  id: "barbara",
  name: "バーバラ",
  enName: "Barbara",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/barbara.webp",
  energyCost: 80,
  base: { hp: 9787.42, atk: 159.3, def: 668.87, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "thrillingtalesofdragonslayers",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "heal" },
  subStatPriority: ["hpPct", "er", "em"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "公演、開始♪ (105.1%×2 + 歌声の輪 + C2水ダメ+15%)",
      kind: "skill",
      duration: 0.88,
      cancelDuration: { dash: 0.07, jump: 0.08 },
      cooldown: 32,
      cdGroup: "skill",
      particles: [],
      buffs: [
        {
          id: "barbara-c2-hydro",
          label: "バーバラC2: 出場キャラ水ダメ+15%",
          target: "active",
          startOffset: 0.35,
          duration: 15,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { dmgBonus: { hydro: 15 } } : {},
        },
      ],
      hits: [
        { offset: 0.7, label: "公演、開始♪ 1", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.0512, gauge: 1, icdGroup: "none" },
        { offset: 1.3, label: "公演、開始♪ 2", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.0512, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "シャイニングミラクル♪ (全体大回復)",
      kind: "burst",
      duration: 2.35,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (299.2%)",
      kind: "charged",
      duration: 0.92,
      hits: [
        { offset: 0.92, label: "重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.9923, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.25,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.1, label: "通常1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.6811, gauge: 1, icdGroup: "barbara-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.18, label: "通常2", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.6394, gauge: 1, icdGroup: "barbara-n" }],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.2, label: "通常3", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.7387, gauge: 1, icdGroup: "barbara-n" }],
        },
        {
          stepDuration: 0.95,
          hits: [{ offset: 0.53, label: "通常4", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.9936, gauge: 1, icdGroup: "barbara-n" }],
        },
      ],
    },
  ],
};
