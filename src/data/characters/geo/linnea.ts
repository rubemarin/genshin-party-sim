import type { CharacterDef } from "../../../types/sim";

const MOONSIGN_IDS = new Set([
  "columbina",
  "flins",
  "ineffa",
  "nefer",
  "lauma",
  "zibai",
  "linnea",
  "jahoda",
  "aino",
  "illuga",
]);

export const linnea: CharacterDef = {
  id: "linnea",
  name: "リンネア",
  enName: "Linnea",
  element: "geo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/linnea.webp",
  energyCost: 60,
  base: {
      "hp": 9894.7,
      "atk": 143.51,
      "def": 906.89,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "goldenfrostboundoath",
  defaultArtifactId: "aubadeofmorningstarandmoon",
  defaultMains: { sands: "defPct", goblet: "defPct", circlet: "cd" },
  subStatPriority: ["cr", "cd", "defPct", "er"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "ルミのやっふー作戦・一回押し (とっておき形態25s: ポコポコ172.8%×2 + パワーハンマー180%月結晶 + 岩耐性-15%/満照-30% + 熟知5%DEF + 月結晶基礎+14%)",
        kind: "skill",
        duration: 0.65,
        cooldown: 18,
        cdGroup: "skill",
        particles: [
          { offset: 1.5, element: "geo", count: 3 },
          { offset: 10.5, element: "geo", count: 3 },
        ],
        buffs: [
          {
            id: "linnea-a1-a4",
            label: "リンネア A1岩耐性-15%(満照-30%) & A4熟知5%DEF & 月結晶基礎+14% & C2水岩CD+40% & C4防御+25%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const moonsignCount = partySlots.filter((s) => MOONSIGN_IDS.has(s.charId)).length;
              const isAscendant = moonsignCount >= 2;
              const tIdx = partySlots.indexOf(targetSlot);
              const tEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              const isHydroGeo = tEl === "hydro" || tEl === "geo";
              return {
                resShred: { geo: isAscendant ? 30 : 15 },
                em: Math.round(sourceStats.def * 0.05),
                stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
                cd: sourceSlot.constellation >= 2 && isHydroGeo ? 40 : 0,
                defPct: sourceSlot.constellation >= 4 ? 25 : 0,
              };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "ルミ召喚", category: "skill", element: "geo", scaleStat: "def", multiplier: 0, gauge: 0, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "linnea-lumi-poko",
            label: "ルミ・ポコポコハンマー",
            startOffset: 1.5,
            interval: 4.5,
            count: 5,
            hit: { label: "ルミのポコポコハンマー", category: "skill", element: "geo", scaleStat: "def", multiplier: 1.728, gauge: 1, icdGroup: "linnea-e", hits: 2, hitInterval: 0.25 },
          },
          {
            id: "linnea-lumi-power",
            label: "ルミ・パワーハンマー (月結晶)",
            startOffset: 3.7,
            interval: 4.5,
            count: 5,
            hit: { label: "ルミのパワーハンマー (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 1.8, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
          },
        ],
      },
    {
        id: "ee",
        shortLabel: "EE(連打)",
        name: "ルミのやっふー作戦・連打 (さいごのきりふだ100万トンハンマー720%DEF月結晶 → がんばり形態25s)",
        kind: "skill",
        duration: 1.35,
        cooldown: 18,
        cdGroup: "skill",
        particles: [
          { offset: 1.0, element: "geo", count: 3 },
          { offset: 10.5, element: "geo", count: 3 },
        ],
        buffs: [
          {
            id: "linnea-a1-a4",
            label: "リンネア A1岩耐性-15%(満照-30%) & A4熟知5%DEF & 月結晶基礎+14% & C2水岩CD+40% & C4防御+25%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const moonsignCount = partySlots.filter((s) => MOONSIGN_IDS.has(s.charId)).length;
              const isAscendant = moonsignCount >= 2;
              const tIdx = partySlots.indexOf(targetSlot);
              const tEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              const isHydroGeo = tEl === "hydro" || tEl === "geo";
              return {
                resShred: { geo: isAscendant ? 30 : 15 },
                em: Math.round(sourceStats.def * 0.05),
                stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
                cd: sourceSlot.constellation >= 2 && isHydroGeo ? 40 : 0,
                defPct: sourceSlot.constellation >= 4 ? 25 : 0,
              };
            },
          },
        ],
        hits: [
          { offset: 1.0, label: "ルミの100万トンハンマー (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 7.2, gauge: 0, icdGroup: "none", lunarType: "crystallize" },
        ],
        offFields: [
          {
            id: "linnea-lumi-ganbari",
            label: "ルミ・ポコポコハンマー (がんばり形態)",
            startOffset: 4.5,
            interval: 5.0,
            count: 4,
            hit: { label: "ルミのポコポコハンマー", category: "skill", element: "geo", scaleStat: "def", multiplier: 1.728, gauge: 1, icdGroup: "linnea-e", hits: 2, hitInterval: 0.25 },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "絶体絶命サバイバル備忘録 (全体初回回復288%DEF + 12s継続回復 + ルミ継続時間リセット)",
        kind: "burst",
        duration: 1.55,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "linnea-a1-a4",
            label: "リンネアQ: ルミ継続時間リセット (A1/A4/月結晶基礎+14%)",
            target: "party",
            startOffset: 0.3,
            duration: 25,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const moonsignCount = partySlots.filter((s) => MOONSIGN_IDS.has(s.charId)).length;
              const isAscendant = moonsignCount >= 2;
              const tIdx = partySlots.indexOf(targetSlot);
              const tEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              const isHydroGeo = tEl === "hydro" || tEl === "geo";
              return {
                resShred: { geo: isAscendant ? 30 : 15 },
                em: Math.round(sourceStats.def * 0.05),
                stellarBaseDmgBonus: Math.min(14, (sourceStats.def / 100) * 0.7),
                cd: sourceSlot.constellation >= 2 && isHydroGeo ? 40 : 0,
                defPct: sourceSlot.constellation >= 4 ? 25 : 0,
              };
            },
          },
        ],
        hits: [],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "捕獲作戦 N(x) (通常1〜3段)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1662, gauge: 0 },
        ],
        normalSequence: [
          { stepDuration: 0.35, hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1662, gauge: 0 }] },
          { stepDuration: 0.38, hits: [{ offset: 0.2, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0111, gauge: 0 }] },
          { stepDuration: 0.48, hits: [{ offset: 0.28, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.6136, gauge: 0 }] },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "フルチャージ狙い撃ち (223.2% 岩)",
        kind: "charged",
        duration: 1.2,
        hits: [
          { offset: 1.05, label: "フルチャージ狙い撃ち", category: "charged", element: "geo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
