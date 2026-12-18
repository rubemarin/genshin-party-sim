import type { CharacterDef } from "../../../types/sim";

export const xiao: CharacterDef = {
  id: "xiao",
  name: "魈",
  enName: "Xiao",
  element: "anemo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/xiao.png",
  energyCost: 70,
  base: {
      "hp": 12735.75,
      "atk": 349.2,
      "def": 799.3,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "primordialjadewingedspear",
  defaultArtifactId: "longnightsoath",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  constellationEnergy: (cons) => (cons >= 1 ? 15 : 0),
  combos: [
    {
        id: "2e",
        shortLabel: "2E",
        name: "風輪両立×2 (455%×2 + 風粒子6)",
        kind: "skill",
        duration: 0.9,
        cooldown: 10,
        cdGroup: "skill",
        particles: [
          { offset: 0.35, element: "anemo", count: 3 },
          { offset: 0.75, element: "anemo", count: 3 },
        ],
        hits: [
          { offset: 0.3, label: "風輪両立(1)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 4.55, gauge: 1, icdGroup: "none" },
          { offset: 0.7, label: "風輪両立(2)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 4.55, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "靖妖儺舞",
        "kind": "burst",
        "duration": 1.1,
        "cooldown": 18,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "hits": []
      },
    {
        id: "q_10p",
        shortLabel: "Q 12落下",
        name: "靖妖儺舞 (本家12高空落下: 404%×12 + 衝突162%×6, 落下ダメ+110%)",
        kind: "burst",
        duration: 14.8,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "xiao-q-buff",
            label: "靖妖儺舞 (落下ダメ+95% ※A1漸増+5〜25%はエンジン側動的計算)",
            target: "self",
            startOffset: 0.2,
            duration: 15,
            stats: { dmgBonus: { plunge: 95 } },
          },
        ],
        hits: [
          { offset: 1.2, label: "靖妖高空落下", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.0402, gauge: 1, icdGroup: "none", hits: 12, hitInterval: 1.02 },
          { offset: 1.1, label: "落下衝突ダメ", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 1.617, gauge: 0, icdGroup: "none", hits: 6, hitInterval: 2.04 },
        ],
      },
  ],
};
