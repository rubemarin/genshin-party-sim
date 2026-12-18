import type { CharacterDef } from "../../../types/sim";

export const illuga: CharacterDef = {
  id: "illuga",
  name: "イルーガ",
  enName: "Illuga",
  element: "geo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/illuga.webp",
  energyCost: 60,
  base: {
      "hp": 11962.41,
      "atk": 191.16,
      "def": 813.57,
      "em": 0
    },
  ascension: {
      "em": 96
    },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "silkenmoonsserenade",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (岩粒子4)",
        kind: "skill",
        duration: 0.6,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "geo", count: 4 }],
        hits: [
          { offset: 0.35, label: "イルーガ E", category: "skill", element: "geo", scaleStat: "em", multiplier: 8.6861, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (月結晶+567%EM実数加算 + 岩+84%EM + 会心/熟知配布)",
        kind: "burst",
        duration: 1.45,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "illuga-q-lcr",
            label: "イルーガQ+A1+A4: 月結晶実数加算567%EM & 会心/熟知配布",
            target: "party",
            startOffset: 0.4,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot }) => {
              const isC6 = sourceSlot.constellation >= 6;
              return {
                flatDmg: {
                  lunarCrystallize: sourceStats.em * (4.0666 + 1.6),
                  geo: sourceStats.em * (0.6048 + 0.24),
                },
                cr: isC6 ? 10 : 5,
                cd: isC6 ? 30 : 10,
                em: isC6 ? 80 : 50,
              };
            },
          },
        ],
        hits: [
          { offset: 0.85, label: "イルーガ Q", category: "burst", element: "geo", scaleStat: "em", multiplier: 14.8896, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
