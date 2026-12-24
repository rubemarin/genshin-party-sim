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
        duration: 0.467,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.3, element: "geo", count: 1 }],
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
          { offset: 1.583, label: "三垣の威儀法 1段", category: "burst", element: "geo", scaleStat: "def", multiplier: 2.2853, gauge: 1, icdGroup: "none" },
          { offset: 1.583, label: "三垣の威儀法 2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 3.1994, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "翔ける霊駒 (1段310.6%DEF岩 + 2段253.7%DEF月結晶 + A1:+60%DEF + 岩粒子1)",
        kind: "skill",
        duration: 0.75,
        particles: [{ offset: 0.5, element: "geo", count: 1 }],
        hits: [
          { offset: 0.5, label: "翔ける霊駒 1段", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.1055, gauge: 1, icdGroup: "none" },
          { offset: 0.567, label: "翔ける霊駒 2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.5374, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    {
        id: "n4se",
        shortLabel: "N4sE",
        name: "隙を過ぐる月 N4→翔ける霊駒 (2.97s: N1〜N4 + 月結晶追加 + sE + 岩粒子1)",
        kind: "normal",
        duration: 2.967,
        particles: [{ offset: 2.717, element: "geo", count: 1 }],
        hits: [
          { offset: 0.183, label: "隙を過ぐる月 N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.0184, gauge: 1, icdGroup: "zibai-na" },
          { offset: 0.5, label: "隙を過ぐる月 N2", category: "normal", element: "geo", scaleStat: "def", multiplier: 0.9378, gauge: 1, icdGroup: "zibai-na" },
          { offset: 0.883, label: "隙を過ぐる月 N3", category: "normal", element: "geo", scaleStat: "def", multiplier: 0.6222, gauge: 1, icdGroup: "zibai-na", hits: 2, hitInterval: 0.167 },
          { offset: 1.717, label: "隙を過ぐる月 N4", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.5692, gauge: 1, icdGroup: "zibai-na" },
          { offset: 1.767, label: "隙を過ぐる月 N4追加 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 0.5302, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
          { offset: 2.717, label: "翔ける霊駒 1段", category: "skill", element: "geo", scaleStat: "def", multiplier: 3.1055, gauge: 1, icdGroup: "none" },
          { offset: 2.784, label: "翔ける霊駒 2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.5374, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃 (110.2%×2)",
        kind: "charged",
        duration: 1.15,
        hits: [
          { offset: 0.533, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.102, gauge: 0, icdGroup: "none", hits: 2, hitInterval: 0.05 },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "隙を過ぐる月通常 N(x) (1〜4段・防御参照岩付与 / 満照N4追加月結晶)",
        kind: "normal",
        duration: 0.3,
        hits: [
          { offset: 0.183, label: "隙を過ぐる月 N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.0184, gauge: 1, icdGroup: "zibai-na" },
        ],
        normalSequence: [
          { stepDuration: 0.3, hits: [{ offset: 0.183, label: "隙を過ぐる月 N1", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.0184, gauge: 1, icdGroup: "zibai-na" }] },
          { stepDuration: 0.3, hits: [{ offset: 0.2, label: "隙を過ぐる月 N2", category: "normal", element: "geo", scaleStat: "def", multiplier: 0.9378, gauge: 1, icdGroup: "zibai-na" }] },
          { stepDuration: 0.667, hits: [{ offset: 0.283, label: "隙を過ぐる月 N3", category: "normal", element: "geo", scaleStat: "def", multiplier: 0.6222, gauge: 1, icdGroup: "zibai-na", hits: 2, hitInterval: 0.167 }] },
          {
            stepDuration: 0.95,
            hits: [
              { offset: 0.45, label: "隙を過ぐる月 N4", category: "normal", element: "geo", scaleStat: "def", multiplier: 1.5692, gauge: 1, icdGroup: "zibai-na" },
              { offset: 0.5, label: "隙を過ぐる月 N4追加 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 0.5302, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
            ],
          },
        ],
      },
  ],
};
