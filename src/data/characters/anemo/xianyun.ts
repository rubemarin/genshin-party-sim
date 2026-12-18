import type { CharacterDef } from "../../../types/sim";

export const xianyun: CharacterDef = {
  id: "xianyun",
  name: "閑雲",
  enName: "Xianyun",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/xianyun.png",
  energyCost: 70,
  base: {
      "hp": 10409.02,
      "atk": 334.85,
      "def": 572.57,
      "em": 0
    },
  ascension: {
      "atkPct": 28.8
    },
  defaultWeaponId: "cranesechoingcall",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 2 ? 20 : 0, // C2: スキル後15s 自身攻撃力+20%
  }),
  combos: [
    {
        id: "ep",
        shortLabel: "EP",
        name: "朝起鶴雲 (翠緑拡散 + 風粒子5)",
        kind: "skill",
        duration: 1.35,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.9, element: "anemo", count: 5 }],
        hits: [
          { offset: 0.95, label: "閑雲衝撃波", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.5, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "暮集竹星 (A4落下実数加算 最大+9000 & A1会心率+6%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "xianyun-a4-plunge",
            label: "閑雲A4 仙力助推 (落下実数ダメ加算最大+9000)",
            target: "party",
            startOffset: 0.4,
            duration: 16,
            dynamic: ({ sourceStats, sourceSlot }) => {
              const isC2 = sourceSlot.constellation >= 2;
              const cap = isC2 ? 18000 : 9000;
              const ratio = isC2 ? 4.0 : 2.0;
              const flat = Math.min(cap, sourceStats.atk * ratio);
              return {
                flatDmg: { plunge: flat },
                categoryCr: { plunge: 6 }, // A1: 落下攻撃の会心率+4〜10%(平均6%)
              };
            },
          },
        ],
        hits: [
          { offset: 1.0, label: "暮集竹星", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.944, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "xianyun-starwicker",
            label: "竹星追撃",
            startOffset: 3.0,
            interval: 2.0,
            count: 6,
            hit: { label: "竹星", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 0.7056, gauge: 0, icdGroup: "none" },
          },
        ],
      },
  ],
};
