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
  passive: ({ stats, partyElements }) => {
      const geos = Math.max(0, (partyElements ?? []).filter((e) => e === "geo").length - 1);
      const hydros = (partyElements ?? []).filter((e) => e === "hydro").length;
      return {
        defPct: geos * 15,
        em: hydros * 60,
        stellarBaseDmgBonus: Math.min(14, (stats.def / 100) * 0.7),
      };
    },
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "元素スキル",
        "kind": "skill",
        "duration": 0.87,
        "cooldown": 18,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "元素スキル",
            "category": "skill",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.0184,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (月結晶2連撃)",
        kind: "burst",
        duration: 1.6,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.8, label: "爆発1段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.4, gauge: 1, icdGroup: "none", lunarType: "crystallize" },
          { offset: 1.2, label: "爆発2段 (月結晶)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 3.4, gauge: 1, icdGroup: "none", lunarType: "crystallize" },
        ],
      },
    {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "月結晶剣舞 (防御参照 月結晶連撃×12 + 岩粒子5)",
        kind: "skill",
        duration: 10.62,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "geo", count: 5 }],
        hits: [
          { offset: 0.5, label: "月結晶剣撃", category: "lunar", element: "geo", scaleStat: "def", multiplier: 1.65, gauge: 1, icdGroup: "zibai-na", hits: 8, hitInterval: 0.85, lunarType: "crystallize" },
          { offset: 1.7, label: "駿馬踏破 (月結晶+60%DEF)", category: "lunar", element: "geo", scaleStat: "def", multiplier: 2.85, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 1.85, lunarType: "crystallize" },
        ],
      },
  ],
};
