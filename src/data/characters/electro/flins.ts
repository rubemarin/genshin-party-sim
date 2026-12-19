import type { CharacterDef } from "../../../types/sim";

/**
 * フリンズ (Flins) ★5 雷 / 長柄武器
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「聖護の魔槍」: 88.41% / 89.25% / 110.54% / 63.33%×2 / 151.80% / 重撃 203.66%
 * - 元素スキル「古律・孤灯の秘密」(CT16s, 幽炎の露顕10s):
 *   - 強化通常(雷, 1U, 3hit/2.5s): 104.85% / 105.84% / 131.09% / 75.11%×2 / 180.02% / 強化重撃 206.93%
 *   - 粒子生成: 強化通常命中時 2s CD で雷粒子1個
 *   - 特殊スキル「北国の嵐槍」(CT6s / C1:4s): 321.12% 雷スキル (1U, ICDなし) → 6s間Qが「雷霆のシンフォニー」に変化
 * - 元素爆発「旧儀・夜の賓客」(CT20s, エネ80):
 *   - 初撃 467.71% 雷爆発(1U) + 中段 29.23% 月感電×2 (満照&雷雲でさらに×2=計4) + 最終 210.47% 月感電
 *   - 特殊爆発「雷霆のシンフォニー」(エネ30): 128.62% 月感電 + 満照&雷雲時追加 187.08% 月感電
 * - A1(厳冬の響き): 満照時、自身の月感電ダメ+20%
 * - A4(幽炎の囁き): EM + ATKの8% (最大160) / C4で ATKの10% (最大220)
 * - 月兆祝福(旧世の秘奥): ATK100毎チーム月感電基礎ダメ+0.7% (最大+14%)
 * - C1〜C6: エンジン側 flinsState で動的適用 (C4 ATK+20%は常時パッシブ)
 */
export const flins: CharacterDef = {
  id: "flins",
  name: "フリンズ",
  enName: "Flins",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/flins.png",
  energyCost: 80,
  base: {
    hp: 12490.83,
    atk: 351.59,
    def: 808.52,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "bloodsoakedruins",
  defaultArtifactId: "nightoftheskysunveiling",
  defaultMains: {
    sands: "atkPct",
    goblet: "atkPct",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    // C4: 攻撃力+20% (A1/A4/月兆祝福/C1/C2/C3/C5/C6 はエンジン側 flinsState で動的適用)
    ...(slot.constellation >= 4 ? { atkPct: 20 } : {}),
  }),
  constellationEnergy: (cons, rotDur) =>
    cons >= 1 ? Math.max(1, Math.floor(rotDur / 5.5)) * 8 : 0,
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "古律・孤灯の秘密 (幽炎の露顕10s開始・通常/重撃雷強化)",
      kind: "skill",
      duration: 0.35,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "electro", count: 1 }],
      hits: [
        { offset: 0.25, label: "幽炎の露顕・展開", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "sE",
      name: "北国の嵐槍 (321.12% 雷スキル / CT6s・C1:4s / 6s間sQ解放)",
      kind: "skill",
      duration: 0.45,
      cooldown: 4,
      cdGroup: "flins-se",
      particles: [{ offset: 0.35, element: "electro", count: 1 }],
      hits: [
        { offset: 0.3, label: "北国の嵐槍", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.2112, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "sq",
      shortLabel: "sQ",
      name: "雷霆のシンフォニー (特殊爆発エネ30: 128.62% + 満照追加187.08% 月感電)",
      kind: "burst",
      duration: 0.8,
      cooldown: 4,
      cdGroup: "flins-sq",
      hits: [
        { offset: 0.4, label: "雷霆のシンフォニー", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 0, icdGroup: "none", lunarType: "charged" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "旧儀・夜の賓客 (467.71%雷爆発 + 中段29.23%×2[満照×4] + 最終210.47% 月感電)",
      kind: "burst",
      duration: 1.55,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "旧儀・夜の賓客 初撃", category: "burst", element: "electro", scaleStat: "atk", multiplier: 4.6771, gauge: 1, icdGroup: "none" },
        { offset: 1.05, label: "旧儀・夜の賓客 中段1", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 0.2923, gauge: 0, icdGroup: "none", lunarType: "charged" },
        { offset: 1.2, label: "旧儀・夜の賓客 中段2", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 0.2923, gauge: 0, icdGroup: "none", lunarType: "charged" },
        { offset: 1.5, label: "旧儀・夜の賓客 最終", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 2.1047, gauge: 0, icdGroup: "none", lunarType: "charged" },
      ],
    },
    {
      id: "e_q_combo",
      shortLabel: "E sQ連撃",
      name: "幽炎の露顕・嵐槍シンフォニー連撃 (強化通常2周 + 嵐槍sQ×2[C1:×3] + 雷粒子5)",
      kind: "special",
      duration: 9.5,
      cooldown: 16,
      cdGroup: "skill",
      usesBurstEnergy: true,
      particles: [
        { offset: 1.0, element: "electro", count: 1 },
        { offset: 3.0, element: "electro", count: 1 },
        { offset: 5.0, element: "electro", count: 1 },
        { offset: 7.0, element: "electro", count: 1 },
        { offset: 9.0, element: "electro", count: 1 },
      ],
      hits: [
        // 1回目 北国の嵐槍 + 雷霆のシンフォニー
        { offset: 0.45, label: "北国の嵐槍", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.2112, gauge: 1, icdGroup: "none" },
        { offset: 1.0, label: "雷霆のシンフォニー", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 0, icdGroup: "none", lunarType: "charged" },
        // 強化通常 1周目 (N1〜N5 正確倍率)
        { offset: 1.6, label: "強化通常1段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0485, gauge: 1, icdGroup: "flins-na" },
        { offset: 2.0, label: "強化通常2段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0584, gauge: 1, icdGroup: "flins-na" },
        { offset: 2.45, label: "強化通常3段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.3109, gauge: 1, icdGroup: "flins-na" },
        { offset: 2.9, label: "強化通常4段-1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7511, gauge: 1, icdGroup: "flins-na" },
        { offset: 3.1, label: "強化通常4段-2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7511, gauge: 1, icdGroup: "flins-na" },
        { offset: 3.6, label: "強化通常5段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.8002, gauge: 1, icdGroup: "flins-na" },
        // 2回目 北国の嵐槍 + 雷霆のシンフォニー (C0は6s後=6.45s、C1は4s後=4.45sに相当)
        { offset: 4.5, label: "北国の嵐槍", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.2112, gauge: 1, icdGroup: "none" },
        { offset: 5.05, label: "雷霆のシンフォニー", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 0, icdGroup: "none", lunarType: "charged" },
        // 強化通常 2周目 (N1〜N5 正確倍率)
        { offset: 5.65, label: "強化通常1段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0485, gauge: 1, icdGroup: "flins-na" },
        { offset: 6.05, label: "強化通常2段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.0584, gauge: 1, icdGroup: "flins-na" },
        { offset: 6.5, label: "強化通常3段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.3109, gauge: 1, icdGroup: "flins-na" },
        { offset: 6.95, label: "強化通常4段-1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7511, gauge: 1, icdGroup: "flins-na" },
        { offset: 7.15, label: "強化通常4段-2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.7511, gauge: 1, icdGroup: "flins-na" },
        { offset: 7.65, label: "強化通常5段", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.8002, gauge: 1, icdGroup: "flins-na" },
        // 3回目 北国の嵐槍 + 雷霆のシンフォニー (C1限定: CT4s短縮により10s中に3回目が可能)
        { offset: 8.5, label: "北国の嵐槍 (C1)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 3.2112, gauge: 1, icdGroup: "none" },
        { offset: 9.0, label: "雷霆のシンフォニー (C1)", category: "lunar", element: "electro", scaleStat: "atk", multiplier: 1.2862, gauge: 0, icdGroup: "none", lunarType: "charged" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (203.66% / 幽炎の露顕中 206.93% 雷)",
      kind: "charged",
      duration: 0.8,
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.0366, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・上限超過時は自動で5 / 幽炎の露顕中は雷強化)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.25, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8841, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8841, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8925, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.25, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1054, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.2, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6333, gauge: 0, icdGroup: "normal" },
            { offset: 0.38, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6333, gauge: 0, icdGroup: "normal" },
          ],
        },
        {
          stepDuration: 0.62,
          hits: [{ offset: 0.35, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.518, gauge: 0, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
