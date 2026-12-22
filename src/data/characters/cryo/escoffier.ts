import type { CharacterDef } from "../../../types/sim";

/**
 * エスコフィエ (Escoffier) ★5 氷 / 長柄武器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「キッチンスキル」: 101.90% / 94.08% / 65.23%+79.73% / 重撃 228.14%
 * - 元素スキル「ミ・キュイ」(CT15s, チルドモード20s):
 *   - 初撃 90.72% + 迸発の刃(ウーシア, 10s CD) 60.48% + フローズン・パフェ 216.0%×20 (1s毎) / 氷粒子4
 * - 元素爆発「デコ・デコパージュ」(CT15s, エネ60): 1067.04% 氷爆発 + 全体回復(309.66%ATK+2372.94)
 * - A1(美食は良薬に勝る): Q後9s(C4:15s) 1s毎に出場キャラ138.24%ATK回復
 * - A4(シーズニングの中の閃き): 水/氷1/2/3/4名時、E/Q命中で12s水・氷耐性 -5/10/15/55%
 * - C1〜C6: エンジン側 escoffierState で動的適用 (C4エネ回復は constellationEnergy)
 */
export const escoffier: CharacterDef = {
  id: "escoffier",
  name: "エスコフィエ",
  enName: "Escoffier",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/escoffier.png",
  energyCost: 60,
  base: {
    hp: 13348.04,
    atk: 346.81,
    def: 731.66,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "symphonistofscents",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
    sands: "atkPct",
    goblet: "cryoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: () => ({
    // A1/A4/C1〜C6 はすべてエンジン側 escoffierState で動的適用
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 12 : 0), // C4: ヒーリング・ディッシュ最大7回×2 (会心率期待値約12)
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "ミ・キュイ (初撃90.72% + ウーシア60.48% + パフェ216%×20 + 水氷耐性最大-55% + 氷粒子4)",
      kind: "skill",
      duration: 0.517,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.383, element: "cryo", count: 4 }],
      buffs: [],
      hits: [
        { offset: 0.383, label: "低温調理 初撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.9072, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "escoffier-parfait",
          label: "フローズン・パフェ",
          startOffset: 1.1,
          interval: 1.0,
          count: 20,
          hit: {
            label: "冷製パフェ",
            category: "skill",
            element: "cryo",
            scaleStat: "atk",
            multiplier: 2.16,
            gauge: 1,
            icdGroup: "escoffier-e",
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "デコ・デコパージュ (1067.04% 氷 + 全体回復 + A1継続回復9s)",
      kind: "burst",
      duration: 1.8,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.1, label: "花刀の冴え", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 10.6704, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (228.14%)",
      kind: "charged",
      duration: 0.867,
      hits: [
        { offset: 0.333, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.2814, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
      kind: "normal",
      duration: 0.283,
      hits: [
        { offset: 0.117, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.019, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.117, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.019, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.483,
          hits: [{ offset: 0.267, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9408, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 1.033,
          hits: [
            { offset: 0.45, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6523, gauge: 0, icdGroup: "normal" },
            { offset: 0.667, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7973, gauge: 0, icdGroup: "normal" },
          ],
        },
      ],
    },
  ],
};
