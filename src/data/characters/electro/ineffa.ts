import type { CharacterDef } from "../../../types/sim";

/**
 * イネファ (Ineffa) ★5 雷 / 長柄武器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「サイクロン・ダスター」: 68.86% / 67.65% / 44.98%×2 / 110.83% / 重撃 187.68%
 * - 元素スキル「洗浄モード・定常周波数」(CT16s, シールド20s: 398.13%ATK+3050.92):
 *   - 初撃 155.52% / ビルギッタ放電 172.8% (2s毎×10回, 継続20s) / 雷粒子5
 * - 元素爆発「至高なる指令・全域浄化」(CT15s, エネ60): 1218.24% 雷爆発
 * - A1(オーバークロック): 雷雲存在時、ビルギッタ放電ごとに追加 65% ATK 月感電ダメージ
 * - A4(再構築プロトコル): Q後20s、イネファと出場キャラのEM + 6% ATK
 * - 月兆祝福(疑似中継): ATK100毎チーム月感電基礎ダメ+0.7% (最大+14%)
 * - C1〜C6: エンジン側 ineffaState で動的適用 (C4 4s毎エネ+5は constellationEnergy)
 */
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
    hp: 12613.29,
    atk: 330.07,
    def: 827.73,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "fracturedhalo",
  defaultArtifactId: "aubadeofmorningstarandmoon",
  defaultMains: {
    sands: "atkPct",
    goblet: "atkPct",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: () => ({
    // 月兆祝福・A1・A4・C1〜C6 はエンジン側 ineffaState で動的適用
  }),
  constellationEnergy: (cons, rotDur) =>
    cons >= 4 ? Math.max(1, Math.floor(rotDur / 4.0)) * 5 : 0, // C4: 月感電4s毎エネ+5
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "洗浄モード・定常周波数 (155.52% + シールド20s + ビルギッタ172.8%×10 + A1月感電65% + 雷粒子5)",
      kind: "skill",
      duration: 0.517,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.433, element: "electro", count: 5 }],
      buffs: [],
      hits: [
        { offset: 0.433, label: "スキル初撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5552, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "ineffa-dot",
          label: "ビルギッタ放電",
          startOffset: 0.6,
          interval: 2.0,
          count: 10,
          hit: { label: "ビルギッタ雷撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.728, gauge: 1, icdGroup: "ineffa-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "至高なる指令・全域浄化 (1218.24%雷 + A4本人/出場EM+6%ATK + C2懲戒訓示300%月感電)",
      kind: "burst",
      duration: 2.1,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [],
      hits: [
        { offset: 0.9, label: "爆発雷撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 12.1824, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (187.68%)",
      kind: "charged",
      duration: 0.717,
      hits: [
        { offset: 0.383, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.8768, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
      kind: "normal",
      duration: 0.2,
      hits: [
        { offset: 0.15, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6886, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.2,
          hits: [{ offset: 0.15, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6886, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.317,
          hits: [{ offset: 0.283, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6765, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.55,
          hits: [
            { offset: 0.167, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4498, gauge: 0, icdGroup: "normal" },
            { offset: 0.35, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4498, gauge: 0, icdGroup: "normal" },
          ],
        },
        {
          stepDuration: 0.867,
          hits: [{ offset: 0.45, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1083, gauge: 0, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
