import type { CharacterDef } from "../../../types/sim";

export const wanderer: CharacterDef = {
  id: "wanderer",
  name: "放浪者",
  enName: "Wanderer",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/wanderer.png",
  energyCost: 60,
  base: {
      "hp": 10164.11,
      "atk": 327.67,
      "def": 607.16,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "tulaytullahsremembrance",
  defaultArtifactId: "desertpavilionchronicle",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct"
    ],
  passive: ({ slot, partyElements }) => {
    const els = partyElements ?? [];
    const hasPyro = els.includes("pyro");
    const hasCryo = els.includes("cryo");
    return {
      independentMult: { normal: 1.537, charged: 1.43 },
      atkPct: hasPyro ? 30 : 0, // A1: 炎吸収時のみ攻撃力+30%
      cr: hasCryo ? 20 : 0, // A1: 氷吸収時のみ会心率+20%
      ...(slot.constellation >= 2 ? { dmgBonus: { burst: 200 } } : {}), // C2: 爆発ダメ最大+200%
    };
  },
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "浮遊起動",
        "kind": "skill",
        "duration": 0.6,
        "cooldown": 6,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "anemo",
            "count": 4
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "浮遊起動",
            "category": "skill",
            "element": "anemo",
            "scaleStat": "atk",
            "multiplier": 1.7136,
            "gauge": 1,
            "icdGroup": "none"
          }
        ]
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "狂言・式楽伍番 (265%×5 = 1325%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.0, label: "式楽伍番", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.65, gauge: 1, icdGroup: "wand-q", hits: 5, hitInterval: 0.08 },
        ],
      },
    {
        id: "e_6n3",
        shortLabel: "E 6N3",
        name: "羽画・風姿華伝 (独立乗算1.54x N2C/N3連撃 + A4風矢×16 + 風粒子5)",
        kind: "normal",
        duration: 9.8,
        cooldown: 6,
        cdGroup: "skill",
        particles: [
          { offset: 1.2, element: "anemo", count: 1 },
          { offset: 2.8, element: "anemo", count: 1 },
          { offset: 4.4, element: "anemo", count: 1 },
          { offset: 6.0, element: "anemo", count: 1 },
          { offset: 7.6, element: "anemo", count: 1 },
        ],
        hits: [
          { offset: 0.45, label: "空居N1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.358, gauge: 1, icdGroup: "wand-na", hits: 8, hitInterval: 1.02 },
          { offset: 0.78, label: "空居N2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.285, gauge: 1, icdGroup: "wand-na", hits: 8, hitInterval: 1.02 },
          { offset: 1.15, label: "空居N3×2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.88, gauge: 1, icdGroup: "wand-na", hits: 5, hitInterval: 1.55 },
          { offset: 1.4, label: "A4 風矢×4 (C1強化)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.4, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 2.0 },
        ],
      },
  ],
};
