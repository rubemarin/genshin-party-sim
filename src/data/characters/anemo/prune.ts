import type { CharacterDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

/**
 * プルーネ (Prune) ★4 風 / 法器
 * 公式仕様 (kqmsim prune, Lv10):
 * - E: 27F(0.45s), CD15s (301.39% + 変換368.21%, 風粒子5 + A4全ダメ最大+50% & 魔導ATK+30%)
 * - Q: 71F(1.18s), CD18s (初撃174.53% + 継続126.79%×9)
 * - C (重撃): 95F(1.58s) / D・J46F (240.34%)
 * - N1〜N3: 23/49/63F (87.52%/86.91%/122.36%)
 */
export const prune: CharacterDef = {
  id: "prune",
  name: "プルーネ",
  enName: "Prune",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/prune.webp",
  energyCost: 70,
  base: { hp: 9678.67, atk: 220.89, def: 580.14, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "oathsworneye",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: ({ partySlots }) => {
    const hexCount = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
    return hexCount >= 2 ? { atkPct: 60 } : {};
  },
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "元素スキル (A4チーム全ダメ最大+50% & 魔導攻撃+30% + 風粒子5)",
      kind: "skill",
      duration: 0.45,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 5 }],
      buffs: [
        {
          id: "prune-a4-dmg",
          label: "プルーネA4+魔導: チーム全ダメ最大+50% & 攻撃+30%",
          target: "party",
          startOffset: 0.2,
          duration: 18,
          dynamic: ({ sourceStats, partySlots }) => {
            const hexCount = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
            return {
              dmgBonus: { all: Math.min(50, Math.max(0, sourceStats.atk - 2000) * 0.025) },
              atkPct: hexCount >= 2 ? 30 : 0,
            };
          },
        },
      ],
      hits: [
        { offset: 0.35, label: "プルーネ E", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.0139, gauge: 1, icdGroup: "none" },
        { offset: 0.55, label: "プルーネ変換撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.6821, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "元素爆発 (初撃174.5% + 継続追撃126.8%×9)",
      kind: "burst",
      duration: 1.18,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.9, label: "プルーネ Q初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.7453, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "prune-q-dot",
          label: "プルーネ爆発追撃",
          startOffset: 2.0,
          interval: 1.35,
          count: 9,
          hit: { label: "爆発追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.2679, gauge: 1, icdGroup: "prune-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (240.3%)",
      kind: "charged",
      duration: 1.58,
      cancelDuration: { dash: 0.77, jump: 0.77 },
      hits: [
        { offset: 0.77, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.4034, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数)",
      kind: "normal",
      duration: 0.38,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.32, label: "通常1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8752, gauge: 1, icdGroup: "prune-n" }],
        },
        {
          stepDuration: 0.82,
          hits: [{ offset: 0.4, label: "通常2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8691, gauge: 1, icdGroup: "prune-n" }],
        },
        {
          stepDuration: 1.05,
          hits: [{ offset: 0.7, label: "通常3", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.2236, gauge: 1, icdGroup: "prune-n" }],
        },
      ],
    },
  ],
};
