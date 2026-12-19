import type { CharacterDef } from "../../../types/sim";

export const zibai: CharacterDef = {
  id: "zibai",
  name: "茲白",
  enName: "Zibai",
  element: "geo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/zibai.webp",
  energyCost: 60,
  base: {
      "hp": 12919.44,
      "atk": 224.83,
      "def": 956.85,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "lightbearingmoonshard",
  defaultArtifactId: "nightoftheskysunveiling",
  defaultMains: { sands: "defPct", goblet: "defPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "defPct", "em"],
  passive: ({ partyElements }) => {
      // A4「雲間に連なる山々」: 他岩1人につき防御+15%、水1人につき熟知+60
      // 月結晶基礎ダメ+14%は E/E連撃 のチームバフ側で適用し本人二重加算を防止
      const geos = Math.max(0, (partyElements ?? []).filter((e) => e === "geo").length - 1);
      const hydros = (partyElements ?? []).filter((e) => e === "hydro").length;
      return {
        defPct: geos * 15,
        em: hydros * 60,
      };
    },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "衆生は忽然たるのみ (隙を過ぐる月15s起動 + 月結晶基礎ダメ+14%)",
        kind: "skill",
        duration: 0.45,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "geo", count: 1 }],
        buffs: [
          {
            id: "zibai-moon-base",
            label: "茲白: チーム月結晶基礎ダメ+14% (C2: チーム月結晶ダメ+30%)",
            target: "party",
            startOffset: 0.1,
            duration: 18,
            dynamic: ({ sourceStats, sourceSlot }) => ({
              stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
              reactionDmgBonus: sourceSlot.constellation >= 2 ? { lunarCrystallize: 30 } : {},
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "隙を過ぐる月起動", category: "skill", element: "geo", scaleStat: "def", multiplier: 0, gauge: 0, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "三垣の威儀法 (1段228.5%DEF岩 + 2段319.9%DEF月結晶 / 隙を過ぐる月+1.7s延長)",
        kind: "burst",
        duration: 1.6,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.8, label: "三垣の威儀法 1段", category: "burst", element: "geo", scaleStat: "def", multiplier: 2.2853, gauge: 1, icdGroup: "none" },
          { offset: 1.2, label: "三垣の威儀法 2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 3.1994, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "隙を過ぐる月連撃 (N4×4 + 満照N4月結晶×4 + 翔ける霊駒×4 / C1:5回 + 岩粒子5)",
        kind: "skill",
        duration: 10.62,
        cooldown: 18,
        cdGroup: "skill",
        particles: [
          { offset: 0.6, element: "geo", count: 1 },
          { offset: 2.6, element: "geo", count: 1 },
          { offset: 4.6, element: "geo", count: 1 },
          { offset: 6.6, element: "geo", count: 1 },
          { offset: 8.6, element: "geo", count: 1 },
        ],
        buffs: [
          {
            id: "zibai-moon-base",
            label: "茲白: チーム月結晶基礎ダメ+14% (C2: チーム月結晶ダメ+30%)",
            target: "party",
            startOffset: 0.1,
            duration: 18,
            dynamic: ({ sourceStats, sourceSlot }) => ({
              stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
              reactionDmgBonus: sourceSlot.constellation >= 2 ? { lunarCrystallize: 30 } : {},
            }),
          },
        ],
        hits: [
          // 隙を過ぐる月 N1〜N4 × 4セット (岩通常ダメ・防御参照)
          ...[0.4, 2.8, 5.2, 7.6].flatMap((t0) => [
            { offset: t0, label: "隙を過ぐる月 N1", category: "normal" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 1.0184, gauge: 1, icdGroup: "zibai-na" },
            { offset: t0 + 0.35, label: "隙を過ぐる月 N2", category: "normal" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 0.9378, gauge: 1, icdGroup: "zibai-na" },
            { offset: t0 + 0.72, label: "隙を過ぐる月 N3", category: "normal" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 0.6222, gauge: 1, icdGroup: "zibai-na", hits: 2, hitInterval: 0.14 },
            { offset: t0 + 1.2, label: "隙を過ぐる月 N4", category: "normal" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 1.5692, gauge: 1, icdGroup: "zibai-na" },
            { offset: t0 + 1.28, label: "隙を過ぐる月 N4追加 (月結晶)", category: "lunar" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 0.5302, gauge: 0, icdGroup: "none", lunarType: "crystallize" as const },
          ]),
          // 特殊元素スキル「翔ける霊駒」× 4回 (1段目310.55%岩スキル + 2段目253.74%月結晶 + A1:+60%DEF)
          ...[1.95, 4.35, 6.75, 9.15].flatMap((t0) => [
            { offset: t0, label: "翔ける霊駒 1段", category: "skill" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 3.1055, gauge: 1, icdGroup: "none" },
            { offset: t0 + 0.12, label: "翔ける霊駒 2段 (月結晶)", category: "lunar" as const, element: "geo" as const, scaleStat: "def" as const, multiplier: 2.5374, gauge: 0, icdGroup: "none", lunarType: "crystallize" as const },
          ]),
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "翔ける霊駒 (1段310.6%DEF岩 + 2段253.7%DEF月結晶 + A1:+60%DEF)",
        kind: "skill",
        duration: 0.65,
        hits: [
          { offset: 0.25, label: "翔ける霊駒 1段", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.1055, gauge: 1, icdGroup: "none" },
          { offset: 0.37, label: "翔ける霊駒 2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.5374, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "隙を過ぐる月通常 N(x) (1〜4段・防御参照岩付与 / 満照N4追加月結晶)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.2, label: "隙を過ぐる月 N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.0184, gauge: 1, icdGroup: "zibai-na" },
        ],
        normalSequence: [
          { stepDuration: 0.35, hits: [{ offset: 0.2, label: "隙を過ぐる月 N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.0184, gauge: 1, icdGroup: "zibai-na" }] },
          { stepDuration: 0.38, hits: [{ offset: 0.2, label: "隙を過ぐる月 N2", category: "normal", element: "geo", scaleStat: "def", multiplier: 0.9378, gauge: 1, icdGroup: "zibai-na" }] },
          { stepDuration: 0.45, hits: [{ offset: 0.18, label: "隙を過ぐる月 N3", category: "normal", element: "geo", scaleStat: "def", multiplier: 0.6222, gauge: 1, icdGroup: "zibai-na", hits: 2, hitInterval: 0.14 }] },
          {
            stepDuration: 0.55,
            hits: [
              { offset: 0.28, label: "隙を過ぐる月 N4", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.5692, gauge: 1, icdGroup: "zibai-na" },
              { offset: 0.36, label: "隙を過ぐる月 N4追加 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 0.5302, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
            ],
          },
        ],
      },
  ],
};
