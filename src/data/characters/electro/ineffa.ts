import type { CharacterDef } from "../../../types/sim";

export const ineffa: CharacterDef = {
  id: "ineffa",
  name: "イネファ",
  enName: "Ineffa",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/ineffa.png",
  energyCost: 60,
  base: {
      "hp": 12613.29,
      "atk": 330.07,
      "def": 827.73,
      "em": 0
    },
  ascension: {
      "cr": 19.2
    },
  defaultWeaponId: "fracturedhalo",
  defaultArtifactId: "aubadeofmorningstarandmoon",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "atkPct",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "ビルギッタ展開 (継続雷173% + A1月感電65%×10 + 雷粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "electro", count: 5 }],
        buffs: [
          {
            id: "ineffa-moonsign",
            label: "イネファ: チーム月感電基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, (sourceStats.atk / 100) * 0.7),
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "スキル初撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5552, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "ineffa-dot",
            label: "ビルギッタ雷撃",
            startOffset: 2.0,
            interval: 2.0,
            count: 9,
            hit: { label: "ビルギッタ雷撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.728, gauge: 1, icdGroup: "ineffa-e" },
          },
          {
            id: "ineffa-a1-lc",
            label: "A1 過電流 (月感電)",
            startOffset: 2.1,
            interval: 2.0,
            count: 9,
            hit: { label: "A1 過電流 (月感電)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 0.65, gauge: 0, icdGroup: "none", lunarType: "charged" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (1218%雷 + A4チーム熟知6%ATK配布)",
        kind: "burst",
        duration: 2.1,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "ineffa-a4-em",
            label: "イネファA4: チーム熟知配布 (6% ATK)",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            dynamic: ({ sourceStats }) => ({ em: Math.round(sourceStats.atk * 0.06) }),
          },
        ],
        hits: [
          { offset: 0.9, label: "爆発雷撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 12.1824, gauge: 2, icdGroup: "none" },
        ],
      },
  ],
};
