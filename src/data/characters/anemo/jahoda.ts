import type { CharacterDef } from "../../../types/sim";
import { MOONSIGN_CHAR_IDS } from "../../weapons/utils";

/**
 * ヤフォダ (Jahoda) ★4 風 / 弓
 * 公式仕様 (kqmsim jahoda, Lv10):
 * - E (奇策・財宝分配法): 41F(0.68s), CD17s (381.6% + ニャンボール230.4%×4, 風粒子4)
 * - Q (秘器・狩人の七つ道具): 36F(0.60s), CD18s (372.96% + ロボ追撃31.08%×6 + A4熟知+100 + C6月兆会心率+5%/会心ダメ+40%)
 * - C (狙い撃ち): 85F(1.42s), 223.2%
 * - N1〜N3: 30/48/88F
 */
export const jahoda: CharacterDef = {
  id: "jahoda",
  name: "ヤフォダ",
  enName: "Jahoda",
  element: "anemo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/jahoda.webp",
  energyCost: 70,
  base: { hp: 9646.05, atk: 223.02, def: 580.14, em: 0 },
  ascension: { heal: 18.46 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "奇策・財宝分配法 (381.6% + ニャンボール230.4%×4 + 風粒子4)",
      kind: "skill",
      duration: 0.68,
      cooldown: 17,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 4 }],
      hits: [
        { offset: 0.35, label: "奇策・財宝分配法", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.816, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "jahoda-e-meow",
          label: "ニャンボール",
          startOffset: 2.15,
          interval: 1.93,
          count: 4,
          hit: { label: "ニャンボール", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "jahoda-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "秘器・狩人の七つ道具 (373% + A4熟知+100 + C6月兆会心バフ)",
      kind: "burst",
      duration: 0.6,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "jahoda-a4-c6",
          label: "ヤフォダA4熟知+100 & C6月兆会心率+5%/会心ダメ+40%",
          target: "party",
          startOffset: 0.72,
          duration: 12,
          dynamic: ({ sourceSlot, partySlots }) => {
            const isAscendant = partySlots.filter((s) => MOONSIGN_CHAR_IDS.has(s.charId)).length >= 2;
            const isC6 = sourceSlot.constellation >= 6 && isAscendant;
            return {
              em: 100,
              cr: isC6 ? 5 : 0,
              cd: isC6 ? 40 : 0,
            };
          },
        },
      ],
      hits: [
        { offset: 0.72, label: "秘器・狩人の七つ道具", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 3.7296, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "jahoda-q-robot",
          label: "ロボ追撃",
          startOffset: 1.4,
          interval: 2.1,
          count: 6,
          hit: { label: "ロボ追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.3108, gauge: 1, icdGroup: "jahoda-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.42,
      hits: [
        { offset: 1.42, label: "狙い撃ち", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.23, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8238, gauge: 0, icdGroup: "jahoda-n" }],
        },
        {
          stepDuration: 0.8,
          hits: [
            { offset: 0.25, label: "通常2-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.3802, gauge: 0, icdGroup: "jahoda-n" },
            { offset: 0.48, label: "通常2-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.3802, gauge: 0, icdGroup: "jahoda-n" },
          ],
        },
        {
          stepDuration: 1.47,
          hits: [{ offset: 0.67, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.012, gauge: 0, icdGroup: "jahoda-n" }],
        },
      ],
    },
  ],
};
