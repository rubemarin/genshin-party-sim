import type { CharacterDef } from "../../../types/sim";

/**
 * 夢見月瑞希 (Yumemizuki Mizuki) ★5 風 / 法器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「夢我夢心」: 94.10% / 84.45% / 128.46% (風, 1U) / 重撃 234.00% (風, 1U)
 * - 元素スキル「秋沙歌枕巡り」(CT15s, 夢浮かみ5s+A1延長最大10s, 風粒子4):
 *   - 初撃 103.94% ATK / 継続攻撃 80.84% ATK (0.75s毎, 1.2s ICD)
 *   - 夢浮かみバフ: 拡散ダメ +EM×0.45% / 星拡散ダメ +EM×0.045%
 * - 元素爆発「極楽秘湯療法」(CT15s, エネ60, 継続12s):
 *   - 初撃 169.34% ATK (2U) + 夢念の衝撃波 127.01% ATK×8 (1.5s毎, 1U)
 * - A1(名月浮声): 夢浮かみ中拡散/星拡散で継続+2.5s×最大2回 (計10s)
 * - A4(昼想夜夢): 夢浮かみ中、他キャラのPHEC命中で瑞希EM+100 (4s)
 * - 固有天賦(廓然夢生):
 *   - 2.5s CDで次の継続風ダメに +1000% EM 実数加算 + 輝映・星拡散時は追加 1000% EM 星拡散反応ダメ
 *   - 夢浮かみ中、チーム全員のEM + 瑞希EMの10%
 * - C1〜C6: エンジン側 mizukiState で動的適用 (C4エネ+20は constellationEnergy)
 */
export const mizuki: CharacterDef = {
  id: "mizuki",
  name: "夢見月瑞希",
  enName: "Yumemizuki Mizuki",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mizuki.png",
  energyCost: 60,
  base: {
    hp: 12735.75,
    atk: 215.26,
    def: 757.03,
    em: 0,
  },
  ascension: {
    em: 115.2,
  },
  enablesStellarSwirl: true,
  defaultWeaponId: "sunnymorningsleepin",
  defaultArtifactId: "scarletproof",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "cr", "cd", "er"],
  passive: () => ({
    // 夢浮かみバフ・A4・廓然夢生・C1〜C6 はすべてエンジン側 mizukiState で動的適用
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 20 : 0), // C4: 名菓拾い5×最大4回=+20
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "秋沙歌枕巡り (103.94% ATK + 夢浮かみ風波×13 + 廓然夢生1000%星拡散 + 風粒子4)",
      kind: "skill",
      duration: 0.5,
      cooldown: 15,
      cdGroup: "skill",
      particles: [
        { offset: 0.5, element: "anemo", count: 1 },
        { offset: 2.5, element: "anemo", count: 1 },
        { offset: 5.0, element: "anemo", count: 1 },
        { offset: 7.5, element: "anemo", count: 1 },
      ],
      hits: [
        { offset: 0.033, label: "秋沙歌枕巡り 初撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.0394, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "mizuki-float-wave",
          label: "夢浮かみ風波",
          startOffset: 0.9,
          interval: 0.72,
          count: 13,
          hit: {
            label: "夢浮かみ風波",
            category: "skill",
            element: "anemo",
            scaleStat: "atk",
            multiplier: 0.8084,
            gauge: 1,
            icdGroup: "mizuki-float",
          },
        },
      ],
    },
    {
      id: "e_full",
      shortLabel: "E完走",
      name: "秋沙歌枕巡り・完走 (E発動0.5s + 夢浮かみ終了まで9.5s浮遊 / 計10.0s・風波×13・風粒子4)",
      kind: "skill",
      duration: 10.0,
      cooldown: 15,
      cdGroup: "skill",
      particles: [
        { offset: 0.5, element: "anemo", count: 1 },
        { offset: 2.5, element: "anemo", count: 1 },
        { offset: 5.0, element: "anemo", count: 1 },
        { offset: 7.5, element: "anemo", count: 1 },
      ],
      hits: [
        { offset: 0.033, label: "秋沙歌枕巡り 初撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.0394, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "mizuki-float-wave",
          label: "夢浮かみ風波",
          startOffset: 0.9,
          interval: 0.72,
          count: 13,
          hit: {
            label: "夢浮かみ風波",
            category: "skill",
            element: "anemo",
            scaleStat: "atk",
            multiplier: 0.8084,
            gauge: 1,
            icdGroup: "mizuki-float",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "極楽秘湯療法 (169.34% ATK + 夢念の衝撃波127.01%×8 + 回復)",
      kind: "burst",
      duration: 1.567,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.55, label: "極楽秘湯療法 初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.6934, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "mizuki-q-off",
          label: "夢念の衝撃波",
          startOffset: 1.8,
          interval: 1.5,
          count: 8,
          hit: {
            label: "夢念の衝撃波",
            category: "burst",
            element: "anemo",
            scaleStat: "atk",
            multiplier: 1.2701,
            gauge: 1,
            icdGroup: "mizuki-qoff",
          },
        },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (234.00% 風)",
      kind: "charged",
      duration: 1.033,
      hits: [
        { offset: 0.65, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.34, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n1",
      shortLabel: "N1",
      name: "通常1段 (夢浮かみ終了後の繋ぎ用: 94.10% 風 / 0.30s)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.117, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.941, gauge: 1, icdGroup: "normal" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.117, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.941, gauge: 1, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.3,
          hits: [{ offset: 0.117, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.941, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.617,
          hits: [{ offset: 0.317, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8445, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 1.217,
          hits: [{ offset: 0.617, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.2846, gauge: 1, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
