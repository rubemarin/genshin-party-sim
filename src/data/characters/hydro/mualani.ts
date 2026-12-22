import type { CharacterDef } from "../../../types/sim";

/**
 * ムアラニ (Mualani) ★5 水 / 法器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「クーリングトリートメント」: 92.51% / 80.33% / 126.06% (水, 1U) / 重撃 257.18% (水, 1U)
 * - 元素スキル「サメサメウェーブブレイカー」(CT6s, 水粒子4.5[4個50%/5個50%]):
 *   - サメサメバイト・ビッグウェーブ(3層): 15.62% + 7.81%×3 + 39.06% = 78.11% HP (通常攻撃扱い, 1U ICDなし)
 * - 元素爆発「爆瀑ロケット」(CT15s, エネ60): 105.19% HP (1U ICDなし)
 * - A4(ナタのナンバーワンガイド): 夜魂バースト毎に1層(20s, 最大3層) → Q発動時に全消費し +15/30/45% HP
 * - C1〜C6: エンジン側 mualaniState で動的適用 (C4 Q+75% & エネ+16)
 */
export const mualani: CharacterDef = {
  id: "mualani",
  name: "ムアラニ",
  enName: "Mualani",
  element: "hydro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/mualani.png",
  energyCost: 60,
  base: {
    hp: 15184.93,
    atk: 181.78,
    def: 570.27,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "surfsup",
  defaultArtifactId: "obsidiancodex",
  defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "hpPct", "em"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 4 ? { dmgBonus: { burst: 75 } } : {}), // C4: 爆瀑ロケットダメ+75% ※A4/C1/C3/C5/C6はエンジン側で動的計算
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 16 : 0), // C4: プクフグ回収2個×8=+16
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "サメサメウェーブブレイカー (15.62% HP 基礎噛みつき + 水粒子4.5)",
      kind: "skill",
      duration: 1.08,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "hydro", count: 4.5 }],
      hits: [
        { offset: 0.35, label: "サメサメバイト 基礎", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.1562, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "爆瀑ロケット (105.19% + A4 最大45% HP 蒸発)",
      kind: "burst",
      duration: 1.8,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.2, label: "爆瀑ロケット", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.0519, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "e_3bite",
      shortLabel: "E 3噛み",
      name: "サメサメウェーブブレイカー (3層ビッグウェーブ 78.11%HP×3 + 水粒子4.5)",
      kind: "normal",
      duration: 10.02,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 1.5, element: "hydro", count: 4.5 }],
      hits: [
        { offset: 1.8, label: "サメくん3層噛みつき(1)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7811, gauge: 1, icdGroup: "none" },
        { offset: 4.1, label: "サメくん3層噛みつき(2)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7811, gauge: 1, icdGroup: "none" },
        { offset: 6.4, label: "サメくん3層噛みつき(3)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7811, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "e_1bite_q",
      shortLabel: "E 1噛み Q",
      name: "本家ムアラニ前半: E + 3層噛みつき1回 + E解除 + 爆瀑ロケット (水粒子4.5)",
      kind: "burst",
      duration: 6,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      particles: [{ offset: 1.5, element: "hydro", count: 4.5 }],
      hits: [
        { offset: 1.9, label: "サメくん3層噛みつき(1)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7811, gauge: 1, icdGroup: "none" },
        { offset: 4.5, label: "爆瀑ロケット", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.0519, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "e_1bite",
      shortLabel: "E 1噛み",
      name: "本家ムアラニ後半: E + 3層噛みつき1回 + E解除 (水粒子4.5)",
      kind: "normal",
      duration: 4.1,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 1.5, element: "hydro", count: 4.5 }],
      hits: [
        { offset: 2.0, label: "サメくん3層噛みつき(2)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7811, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (257.18% 水)",
      kind: "charged",
      duration: 0.9,
      hits: [
        { offset: 0.45, label: "重撃", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.5718, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.22, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.9251, gauge: 1, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.9251, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 0.8033, gauge: 1, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.28, label: "通常3段", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.2606, gauge: 1, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
