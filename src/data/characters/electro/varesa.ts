import type { CharacterDef } from "../../../types/sim";

/**
 * ヴァレサ (Varesa) ★5 雷 / 法器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「バイ・ザ・ホーンズ」:
 *   - 通常時: 84.20% / 72.05% / 101.36% / 重撃 160.70% / 高空落下 368.25% (夜魂+25)
 *   - 猛烈パッション: 97.93% / 93.65% / 132.46% / 重撃 166.75% / 高空落下 552.37% (夜魂全消費→マキシマムドライブ)
 * - 元素スキル「ホッピング・ナイトレインボー」(CT9s×2チャージ, 夜魂上限40):
 *   - 突進 134.06% (パッション時 191.52%) / 夜魂+20 + 追撃5s(スタミナ無消費重撃)
 * - 元素爆発「シャイニングヴェント！」(CT18s, エネ70):
 *   - 飛び蹴り 621.22% (パッション時 1035.36%) → 猛烈パッション突入
 *   - 特殊爆発「大火山おろし」(エネ30, 落下ダメ扱い): 724.75%
 * - A1(連翔、三段跳び！): E後5s「レインボークラッシュ」→ 落下着地 +50%ATK (パッション/C1時 +180%ATK)
 * - A4(ヒーロー、二度目の見参！): 夜魂バースト時 ATK+35% (12s, 最大2層=+70%)
 * - C1〜C6: エンジン側 varesaState で動的適用 (C6 落下/爆発CR+10%/CD+100%は常時パッシブ)
 */
export const varesa: CharacterDef = {
  id: "varesa",
  name: "ヴァレサ",
  enName: "Varesa",
  element: "electro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/varesa.png",
  energyCost: 70,
  base: {
    hp: 12699.01,
    atk: 356.38,
    def: 781.62,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "vividnotions",
  defaultArtifactId: "longnightsoath",
  defaultMains: {
    sands: "atkPct",
    goblet: "electroDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    // C6: 落下攻撃・元素爆発 CR+10% / CD+100% (A1/A4/C1〜C5はエンジン側 varesaState で動的適用)
    ...(slot.constellation >= 6
      ? { categoryCr: { plunge: 10, burst: 10 }, categoryCd: { plunge: 100, burst: 100 } }
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 6 ? 100 : cons >= 2 ? 46 : 0), // C2: 落下着地毎+11.5(×4=46), C6: マキシマムドライブ毎+30追加
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "ホッピング・ナイトレインボー (突進134.06%/パッション191.52% + 夜魂+20 + A1レインボークラッシュ)",
      kind: "skill",
      duration: 0.35,
      cooldown: 9,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "electro", count: 3 }],
      hits: [
        { offset: 0.35, label: "突進スキル", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3406, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "シャイニングヴェント！ (621.22% / パッション時1035.36% + 猛烈パッション突入)",
      kind: "burst",
      duration: 1.5,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "シャイニングヴェント", category: "burst", element: "electro", scaleStat: "atk", multiplier: 6.2122, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "sq",
      shortLabel: "sQ",
      name: "大火山おろし (特殊爆発エネ30: 724.75% 落下扱い + C4与ダメ+100%)",
      kind: "burst",
      duration: 0.85,
      cooldown: 2,
      cdGroup: "varesa-sq",
      hits: [
        { offset: 0.45, label: "特殊爆発・大火山おろし", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "落下攻撃 (368.25% / パッション時552.37% + A1レインボークラッシュ消費)",
      kind: "special",
      duration: 0.85,
      hits: [
        { offset: 0.45, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 3.6825, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "plunge_combo",
      shortLabel: "落下ループ",
      name: "ECP×4 + 特殊爆発・大火山おろし×2[C2:×4] (正確Lv10倍率 + A1/A4/C1〜C6 + 雷粒子6)",
      kind: "special",
      duration: 11.55,
      particles: [
        { offset: 0.6, element: "electro", count: 3 },
        { offset: 4.5, element: "electro", count: 3 },
      ],
      hits: [
        // セット1: E→C→落下(夜魂45→パッション突入) → パッションE→C→パッション落下 → 大火山おろし
        { offset: 0.35, label: "突進スキル", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3406, gauge: 1, icdGroup: "none" },
        { offset: 0.65, label: "ヴァレサ重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.607, gauge: 1, icdGroup: "varesa-ca" },
        { offset: 1.2, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 3.6825, gauge: 1, icdGroup: "none" },
        { offset: 1.75, label: "突進スキル", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3406, gauge: 1, icdGroup: "none" },
        { offset: 2.05, label: "ヴァレサ重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.607, gauge: 1, icdGroup: "varesa-ca" },
        { offset: 2.6, label: "猛烈パッション落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5237, gauge: 1, icdGroup: "none" },
        { offset: 3.3, label: "特殊爆発・大火山おろし", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
        // セット2: E→C→落下 → パッションE→C→パッション落下 → 大火山おろし
        { offset: 4.4, label: "突進スキル", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3406, gauge: 1, icdGroup: "none" },
        { offset: 4.7, label: "ヴァレサ重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.607, gauge: 1, icdGroup: "varesa-ca" },
        { offset: 5.25, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 3.6825, gauge: 1, icdGroup: "none" },
        { offset: 5.8, label: "突進スキル", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3406, gauge: 1, icdGroup: "none" },
        { offset: 6.1, label: "ヴァレサ重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.607, gauge: 1, icdGroup: "varesa-ca" },
        { offset: 6.65, label: "猛烈パッション落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5237, gauge: 1, icdGroup: "none" },
        { offset: 7.35, label: "特殊爆発・大火山おろし", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
        // 締め: E→C→パッション落下
        { offset: 8.5, label: "突進スキル", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.3406, gauge: 1, icdGroup: "none" },
        { offset: 8.8, label: "ヴァレサ重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.607, gauge: 1, icdGroup: "varesa-ca" },
        { offset: 9.4, label: "猛烈パッション落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5237, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (160.70% / パッション時166.75% 雷)",
      kind: "charged",
      duration: 0.7,
      hits: [
        { offset: 0.35, label: "ヴァレサ重撃", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.607, gauge: 1, icdGroup: "varesa-ca" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3 / パッション時強化)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.25, label: "通常1段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.842, gauge: 1, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.842, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7205, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.52,
          hits: [{ offset: 0.3, label: "通常3段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0136, gauge: 1, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
