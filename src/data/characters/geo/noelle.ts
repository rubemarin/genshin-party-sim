import type { CharacterDef } from "../../../types/sim";

/**
 * ノエル (Noelle) ★4 岩 / 両手剣
 * 公式仕様 (kqmsim noelle, Lv10):
 * - E (護心鎧): 43F(0.72s) / D・J11F, CD24s (DEF216% + シールド + C4破裂ATK400%)
 * - Q (大掃除): 83F(1.38s) / D・J81F, CD15s (120.96% + 167.04% + DEF72%/C6:122%→ATK変換 15s)
 * - N1〜N4: 38/46/31/106F (岩付与想定)
 */
export const noelle: CharacterDef = {
  id: "noelle",
  name: "ノエル",
  enName: "Noelle",
  element: "geo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/noelle.webp",
  energyCost: 60,
  base: { hp: 12071.16, atk: 191.16, def: 798.55, em: 0 },
  ascension: { defPct: 30 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "marechausseehunter",
  defaultMains: { sands: "defPct", goblet: "geoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "defPct", "er"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "護心鎧 (DEF216% + シールド)",
      kind: "skill",
      duration: 0.72,
      cancelDuration: { dash: 0.18, jump: 0.18 },
      cooldown: 24,
      cdGroup: "skill",
      particles: [],
      hits: [
        { offset: 0.23, label: "護心鎧", category: "skill", element: "geo", scaleStat: "def", multiplier: 2.16, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "大掃除 (121%+167% + 防御72%/C6:122%→攻撃力変換 15s)",
      kind: "burst",
      duration: 1.38,
      cancelDuration: { dash: 1.35, jump: 1.35 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "noelle-q-conv",
          label: "ノエルQ 大掃除 (防御72%/C6:122%→攻撃力変換)",
          target: "self",
          startOffset: 0.5,
          duration: 15,
          dynamic: ({ sourceStats, sourceSlot }) => ({
            atkFlat: sourceStats.def * (sourceSlot.constellation >= 6 ? 1.22 : 0.72),
          }),
        },
      ],
      hits: [
        { offset: 0.45, label: "大掃除 爆発", category: "burst", element: "geo", scaleStat: "atk", multiplier: 1.2096, gauge: 1, icdGroup: "none" },
        { offset: 1.0, label: "大掃除 スキル斬撃", category: "burst", element: "geo", scaleStat: "atk", multiplier: 1.6704, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数 / 大掃除岩付与)",
      kind: "normal",
      duration: 0.63,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.63,
          hits: [{ offset: 0.45, label: "岩通常1", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.564, gauge: 1, icdGroup: "noelle-n" }],
        },
        {
          stepDuration: 0.77,
          hits: [{ offset: 0.4, label: "岩通常2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.4501, gauge: 1, icdGroup: "noelle-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [{ offset: 0.32, label: "岩通常3", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.7051, gauge: 1, icdGroup: "noelle-n" }],
        },
        {
          stepDuration: 1.77,
          hits: [{ offset: 0.68, label: "岩通常4", category: "normal", element: "geo", scaleStat: "atk", multiplier: 2.2423, gauge: 1, icdGroup: "noelle-n" }],
        },
      ],
    },
  ],
};
