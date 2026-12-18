import type { CharacterDef } from "../../../types/sim";

export const nefer: CharacterDef = {
  id: "nefer",
  name: "ネフェル",
  enName: "nefer",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/nefer.webp",
  energyCost: 60,
  base: {
      "hp": 12703.91,
      "atk": 344.42,
      "def": 799.3,
      "em": 100
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "reliquaryoftruth",
  defaultArtifactId: "nightoftheskysunveiling",
  defaultMains: { sands: "em", goblet: "em", circlet: "cd" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: () => ({
      // 月兆祝福(+14%基礎ダメ)はEチームバフ、偽りの帳(独立乗算+8%/層 & 3層EM+100)・A4(草露生成+50%)・C1/C2/C4/C6はエンジン側で動的適用
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "盤術・千夜一舞 (草粒子4 + 影の舞9秒・幻の戯最大3回 + チーム月開花基礎ダメ最大+14%)",
        kind: "skill",
        duration: 0.55,
        cooldown: 1.0, // 本家2チャージ制(9s×2): E→3C→E でCT待機が発生しないように設定
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "dendro", count: 4 }],
        buffs: [
          {
            id: "nefer-moonsign",
            label: "ネフェル: チーム月開花基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            dynamic: ({ sourceStats }) => ({
              stellarBaseDmgBonus: Math.min(14, sourceStats.em * 0.0175),
            }),
          },
          {
            id: "nefer-c4-shred",
            label: "ネフェルC4: 影の舞中 周囲の敵の草耐性-20%",
            target: "party",
            startOffset: 0.2,
            duration: 13.5,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 4 ? { resShred: { dendro: 20 } } : {},
          },
        ],
        hits: [
          { offset: 0.3, label: "スキル展開", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.375, emMultiplier: 2.75, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "幻の戯 (影の舞中＆草露1消費で本体2段＋残影月開花3段展開 / 草露0・影の舞外は通常重撃)",
        kind: "charged",
        duration: 1.1,
        hits: [
          { offset: 0.45, label: "ネフェル重撃", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.304, gauge: 1, icdGroup: "nefer-ca", lunarType: "bloom" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "聖約・真眼の幻戯 (2段草爆発・偽りの帳を全消費し+40%/層)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.75, label: "爆発1段", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 4.044, emMultiplier: 8.087, gauge: 1, icdGroup: "none" },
          { offset: 1.05, label: "爆発2段", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 6.065, emMultiplier: 12.131, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "nx",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
        kind: "normal",
        duration: 0.4,
        hits: [
          { offset: 0.25, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.685, gauge: 1, icdGroup: "normal" },
        ],
        normalSequence: [
          {
            stepDuration: 0.4,
            hits: [{ offset: 0.25, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.685, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.42,
            hits: [{ offset: 0.25, label: "通常2段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.676, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.5,
            hits: [
              { offset: 0.24, label: "通常3段-1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.454, gauge: 1, icdGroup: "normal" },
              { offset: 0.36, label: "通常3段-2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.454, gauge: 1, icdGroup: "normal" },
            ],
          },
          {
            stepDuration: 0.65,
            hits: [{ offset: 0.38, label: "通常4段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.098, gauge: 1, icdGroup: "normal" }],
          },
        ],
      },
  ],
};
