import type { CharacterDef } from "../../../types/sim";

/**
 * リネット (Lynette) ★4 風 / 片手剣
 * 公式仕様 (kqmsim lynette, Lv10):
 * - E (エニグマティック・フェイント): 42F(0.70s), CD12s (C4で2チャージ, 482.4% + ウーシア56.16%, 風粒子4)
 * - Q (魔術・アストニシングシフト): 43F(0.72s), CD18s (149.76% + びっくり猫ボックス92.16%×8 + A1チームATK+8〜20%)
 * - C (重撃): 31F(0.52s) / D・J13F (87.38% + 121.38%)
 * - N1〜N4: 24/16/35/60F
 * - C6: E後6s風付与＆風ダメ+20%
 */
export const lynette: CharacterDef = {
  id: "lynette",
  name: "リネット",
  enName: "Lynette",
  element: "anemo",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/lynette.webp",
  energyCost: 70,
  base: { hp: 12397.4, atk: 231.51, def: 711.87, em: 0 },
  ascension: { anemoDmg: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "anemoDmg", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  passive: ({ slot }) => ({
    dmgBonus: { anemo: slot.constellation >= 6 ? 20 : 0 },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "エニグマティック・フェイント (482.4% + ウーシア56.2% + 風粒子4)",
      kind: "skill",
      duration: 0.7,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.47, element: "anemo", count: 4 }],
      hits: [
        { offset: 0.47, label: "エニグマティック・フェイント", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 4.824, gauge: 1, icdGroup: "none" },
        { offset: 0.97, label: "流湧の刃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 0.5616, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "魔術・アストニシングシフト (149.8% + ボックス92.2%×8 + A1攻撃+8〜20%)",
      kind: "burst",
      duration: 0.72,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "lynette-a1-atk",
          label: "リネットA1: チーム全員攻撃力+8〜20%",
          target: "party",
          startOffset: 0.5,
          duration: 10,
          dynamic: ({ partyElements }) => {
            const distinct = Math.min(4, Math.max(1, new Set(partyElements ?? []).size));
            const atkPct = [0, 8, 12, 16, 20][distinct] ?? 8;
            return { atkPct };
          },
        },
      ],
      hits: [
        { offset: 0.3, label: "アストニシングシフト", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.4976, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "lynette-q-box",
          label: "びっくり猫ボックス",
          startOffset: 2.0,
          interval: 1.5,
          count: 8,
          hit: { label: "びっくり猫ボックス", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.9216, gauge: 1, icdGroup: "lynette-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (87.4% + 121.4%)",
      kind: "charged",
      duration: 0.52,
      cancelDuration: { dash: 0.22, jump: 0.22 },
      hits: [
        { offset: 0.2, label: "重撃 1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.8738, gauge: 0, icdGroup: "lynette-c" },
        { offset: 0.22, label: "重撃 2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.2138, gauge: 0, icdGroup: "lynette-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.4,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.28, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8516, gauge: 0, icdGroup: "lynette-n" }],
        },
        {
          stepDuration: 0.27,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7435, gauge: 0, icdGroup: "lynette-n" }],
        },
        {
          stepDuration: 0.58,
          hits: [
            { offset: 0.38, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5508, gauge: 0, icdGroup: "lynette-n" },
            { offset: 0.52, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4268, gauge: 0, icdGroup: "lynette-n" },
          ],
        },
        {
          stepDuration: 1.0,
          hits: [{ offset: 0.48, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2484, gauge: 0, icdGroup: "lynette-n" }],
        },
      ],
    },
  ],
};
