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
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "reliquaryoftruth",
  defaultArtifactId: "nightoftheskysunveiling",
  defaultMains: { sands: "em", goblet: "em", circlet: "cd" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: () => ({
      // 月兆祝福(常時チーム月開花基礎ダメ最大+14%)・A1偽りの帳(満照時: 独立乗算+8%/層 & 3層EM+100/C2 5層EM+200)・A4(草露生成+50%)・C1〜C6はエンジン側で動的適用
    }),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "盤術・千夜一舞 (草粒子4 + 影の舞9秒・幻の戯最大3回)",
        kind: "skill",
        duration: 0.55,
        cooldown: 1.0, // 本家2チャージ制(9s×2): E→3C→E でCT待機が発生しないように設定
        cdGroup: "skill",
        particles: [{ offset: 0.35, element: "dendro", count: 4 }],
        buffs: [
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
          { offset: 0.3, label: "スキル展開", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.3749, emMultiplier: 2.7498, gauge: 1, icdGroup: "none" },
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
        id: "ca3",
        shortLabel: "3Cd",
        name: "幻の戯 3連ダッシュキャンセル (2.85s / 草露3消費・本体2段＋残影月開花3段×3)",
        kind: "charged",
        duration: 2.85,
        hits: [
          { offset: 0.45, label: "ネフェル重撃", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.304, gauge: 1, icdGroup: "nefer-ca", lunarType: "bloom" },
          { offset: 1.4, label: "ネフェル重撃", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.304, gauge: 1, icdGroup: "nefer-ca", lunarType: "bloom" },
          { offset: 2.35, label: "ネフェル重撃", category: "lunar", element: "dendro", scaleStat: "em", multiplier: 2.304, gauge: 1, icdGroup: "nefer-ca", lunarType: "bloom" },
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
          { offset: 0.75, label: "爆発1段", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 4.0435, emMultiplier: 8.087, gauge: 1, icdGroup: "none" },
          { offset: 1.05, label: "爆発2段", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 6.0653, emMultiplier: 12.1306, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "nx",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
        kind: "normal",
        duration: 0.4,
        hits: [
          { offset: 0.25, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6853, gauge: 1, icdGroup: "normal" },
        ],
        normalSequence: [
          {
            stepDuration: 0.4,
            hits: [{ offset: 0.25, label: "通常1段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6853, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.42,
            hits: [{ offset: 0.25, label: "通常2段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.6762, gauge: 1, icdGroup: "normal" }],
          },
          {
            stepDuration: 0.5,
            hits: [
              { offset: 0.24, label: "通常3段-1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.4543, gauge: 1, icdGroup: "normal" },
              { offset: 0.36, label: "通常3段-2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.4543, gauge: 1, icdGroup: "normal" },
            ],
          },
          {
            stepDuration: 0.65,
            hits: [{ offset: 0.38, label: "通常4段", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 1.0979, gauge: 1, icdGroup: "normal" }],
          },
        ],
      },
  ],
};
