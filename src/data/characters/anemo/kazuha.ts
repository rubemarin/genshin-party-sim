import type { CharacterDef } from "../../../types/sim";

export const kazuha: CharacterDef = {
  id: "kazuha",
  name: "楓原万葉",
  enName: "Kaedehara Kazuha",
  element: "anemo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/kazuha.png",
  energyCost: 60,
  base: { hp: 13348.04, atk: 296.58, def: 806.98, em: 0 },
  ascension: { em: 115.2 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
        id: "ep",
        shortLabel: "EP",
        name: "千早振る + 落下攻撃・乱れ嵐斬 (風粒子3 + 拡散)",
        kind: "skill",
        duration: 1.65,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "anemo", count: 3 }],
        buffs: [
          {
            id: "kazuha-a4-dmg",
            label: "万葉A4: 拡散元素ダメバフ (EM×0.04%)",
            target: "party",
            startOffset: 0.45,
            duration: 8,
            dynamic: ({ sourceStats, partyElements }) => {
              const val = Number((sourceStats.em * 0.04).toFixed(2));
              const els = partyElements ?? [];
              const dmgBonus: Record<string, number> = {};
              for (const el of ["pyro", "hydro", "electro", "cryo"] as const) {
                if (els.includes(el)) dmgBonus[el] = val;
              }
              return { dmgBonus };
            },
          },
        ],
        hits: [
          { offset: 0.45, label: "スキル上昇", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.46, gauge: 1, icdGroup: "none" },
          { offset: 1.3, label: "乱れ嵐斬(落下)", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.04, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "万葉の一刀 (8秒 領域拡散 + C2熟知+200)",
        kind: "burst",
        duration: 1.55,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "kazuha-a4-dmg",
            label: "万葉A4: 拡散元素ダメバフ (EM×0.04%)",
            target: "party",
            startOffset: 1.0,
            duration: 12,
            dynamic: ({ sourceStats, partyElements }) => {
              const val = Number((sourceStats.em * 0.04).toFixed(2));
              const els = partyElements ?? [];
              const dmgBonus: Record<string, number> = {};
              for (const el of ["pyro", "hydro", "electro", "cryo"] as const) {
                if (els.includes(el)) dmgBonus[el] = val;
              }
              return { dmgBonus };
            },
          },
          {
            id: "kazuha-c2",
            label: "万葉C2: 領域内熟知+200",
            target: "party",
            startOffset: 0.9,
            duration: 8,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 2 ? { em: 200 } : {},
          },
        ],
        hits: [
          { offset: 1.0, label: "一刀初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 4.72, gauge: 2, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "kazuha-q-dot",
            label: "流風秋野",
            startOffset: 2.5,
            interval: 2.0,
            count: 5,
            hit: {
              label: "流風秋野 追撃",
              category: "burst",
              element: "anemo",
              scaleStat: "atk",
              multiplier: 2.16,
              gauge: 1,
              icdGroup: "none",
            },
          },
        ],
      },
  ],
};
