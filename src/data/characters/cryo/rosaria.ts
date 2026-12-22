import type { CharacterDef } from "../../../types/sim";

/**
 * ロサリア (Rosaria) ★4 氷 / 長柄武器
 * 公式仕様 (kqmsim rosaria, Lv10):
 * - E (罪喰いの懺悔): 50F(0.83s) / D38F / J40F, CD6s (105.12% + 244.80% + A1 CR+12% + 氷粒子3)
 * - Q (臨終の聖礼): 69F(1.15s) / D57F / J59F, CD15s (187.2% + 273.6% + 氷槍237.6%×6 + A4 CR配布 + C6物理耐性-20%)
 * - C (重撃): 66F(1.10s) / D・J22F (270.3%)
 * - N1〜N5: 19/23/31/44/66F
 */
export const rosaria: CharacterDef = {
  id: "rosaria",
  name: "ロサリア",
  enName: "Rosaria",
  element: "cryo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/rosaria.webp",
  energyCost: 60,
  base: { hp: 12288.65, atk: 240.01, def: 709.82, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "罪喰いの懺悔 (105.1% + 244.8% + A1自身CR+12% + 氷粒子3)",
      kind: "skill",
      duration: 0.83,
      cancelDuration: { dash: 0.63, jump: 0.67 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 3 }],
      buffs: [
        {
          id: "rosaria-a1-cr",
          label: "ロサリアA1: 自身会心率+12%",
          target: "self",
          startOffset: 0.4,
          duration: 5,
          stats: { cr: 12 },
        },
      ],
      hits: [
        { offset: 0.4, label: "罪喰いの懺悔 1", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.0512, gauge: 1, icdGroup: "none" },
        { offset: 0.63, label: "罪喰いの懺悔 2", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.448, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "臨終の聖礼 (187.2%+273.6% + 氷槍237.6%×6 + A4会心率配布 + C6物理耐性-20%)",
      kind: "burst",
      duration: 1.15,
      cancelDuration: { dash: 0.95, jump: 0.98 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.25, label: "臨終の聖礼 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 1.872, gauge: 1, icdGroup: "none" },
        { offset: 0.93, label: "臨終の聖礼 氷槍刺突", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.736, gauge: 1, icdGroup: "none" },
      ],
      buffs: [
        {
          id: "rosaria-q-buff",
          label: "ロサリア A4会心率配布(自身以外最大+15%) & C6物理耐性-20%",
          target: "party",
          startOffset: 0.5,
          duration: 10,
          dynamic: ({ sourceStats, sourceSlot, targetSlot }) => {
            const isSelf = sourceSlot.charId === targetSlot.charId;
            const shareCr = !isSelf ? Math.min(15, sourceStats.cr * 0.15) : 0;
            return {
              ...(shareCr > 0 ? { cr: shareCr } : {}),
              ...(sourceSlot.constellation >= 6 ? { resShred: { physical: 20 } } : {}),
            };
          },
        },
      ],
      offFields: [
        {
          id: "rosaria-q-off",
          label: "氷槍追撃",
          startOffset: 2.0,
          interval: 2.0,
          count: 6,
          hit: { label: "氷槍", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.376, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (270.3%)",
      kind: "charged",
      duration: 1.1,
      cancelDuration: { dash: 0.37, jump: 0.37 },
      hits: [
        { offset: 0.37, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.703, gauge: 0, icdGroup: "rosaria-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.32,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.32,
          hits: [{ offset: 0.15, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.037, gauge: 0, icdGroup: "rosaria-n" }],
        },
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.02, gauge: 0, icdGroup: "rosaria-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.32, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.629, gauge: 0, icdGroup: "rosaria-n" },
            { offset: 0.47, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.629, gauge: 0, icdGroup: "rosaria-n" },
          ],
        },
        {
          stepDuration: 0.73,
          hits: [{ offset: 0.53, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.377, gauge: 0, icdGroup: "rosaria-n" }],
        },
        {
          stepDuration: 1.1,
          hits: [
            { offset: 0.43, label: "通常5-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8228, gauge: 0, icdGroup: "rosaria-n" },
            { offset: 0.67, label: "通常5-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.85, gauge: 0, icdGroup: "rosaria-n" },
          ],
        },
      ],
    },
  ],
};
