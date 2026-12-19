import type { CharacterDef } from "../../../types/sim";

/**
 * チャスカ (Chasca) ★5 風 / 弓
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「フェザー・フルーリー」: 94.90% / 88.14% / 58.70%×2 / 50.34%×3 / フルチャージ狙い撃ち 223.20% (風, 1U)
 * - 元素スキル「スピリット・レインズ」(CT6.5s, 夜魂上限80, 風粒子5):
 *   - 共鳴 108.0% / マルチ照準(6発, 重撃扱い): 風弾 87.84% / 光輝弾 299.83% (パーティPHEC元素へ動的変換)
 * - 元素爆発「ソウルリーパーの猛襲」(CT15s, エネ60):
 *   - 裂風弾 158.4% + 分裂6発 (PHEC1名につき2発が光溢弾 372.24%, 残り風弾 186.12%)
 * - A1(弾丸トリック): 異PHEC 1/2/3種で3発目変換(33/66.7/100%) & 光輝弾ダメ+15/35/65%
 * - A4(援護の気持ち): 夜魂バースト時に流紅弾発射 (光輝弾150%=449.75% / 風弾150%=131.76%, 重撃扱い)
 * - C1〜C6: エンジン側 chascaState で動的適用 (C4エネ+9は constellationEnergy)
 */
export const chasca: CharacterDef = {
  id: "chasca",
  name: "チャスカ",
  enName: "Chasca",
  element: "anemo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/chasca.png",
  energyCost: 60,
  base: {
    hp: 9796.73,
    atk: 346.81,
    def: 614.84,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "astralvulturescrimsonplumage",
  defaultArtifactId: "obsidiancodex",
  defaultMains: {
    sands: "atkPct",
    goblet: "atkPct",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: () => ({
    // A1/A4/C1〜C6 はすべてエンジン側 chascaState でパーティPHEC構成に応じて動的適用
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 9 : 0), // C4: 光溢弾6発×1.5=+9
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "スピリット・レインズ (共鳴108% + 夜魂80 + 風粒子5)",
      kind: "skill",
      duration: 0.6,
      cooldown: 6.5,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 5 }],
      hits: [
        { offset: 0.35, label: "スピリット・レインズ 共鳴", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.08, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "ソウルリーパーの猛襲 (裂風弾158.4% + 動的PHEC光溢弾372.24% / 風弾186.12% 計6発)",
      kind: "burst",
      duration: 1.65,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.9, label: "ソウルリーパー弾・裂風", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.584, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "e_4ca",
      shortLabel: "E 4CA",
      name: "スピリット・レインズ 4CA (共鳴 + 動的6発×4回[C1で光輝5発/回] + C2/C6 + 風粒子5)",
      kind: "charged",
      duration: 9.72,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 1.5, element: "anemo", count: 5 }],
      hits: [
        { offset: 0.35, label: "スピリット・レインズ 共鳴", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.08, gauge: 1, icdGroup: "none" },
        { offset: 1.7, label: "マルチ照準・発射 #1", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
        { offset: 3.7, label: "マルチ照準・発射 #2", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
        { offset: 5.7, label: "マルチ照準・発射 #3", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
        { offset: 7.7, label: "マルチ照準・発射 #4", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "フルチャージ狙い撃ち (223.20% 風)",
      kind: "charged",
      duration: 1.1,
      hits: [
        { offset: 0.9, label: "フルチャージ狙い撃ち", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.949, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.949, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8814, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.48,
          hits: [
            { offset: 0.2, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.587, gauge: 0, icdGroup: "normal" },
            { offset: 0.36, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.587, gauge: 0, icdGroup: "normal" },
          ],
        },
        {
          stepDuration: 0.6,
          hits: [
            { offset: 0.2, label: "通常4段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5034, gauge: 0, icdGroup: "normal" },
            { offset: 0.34, label: "通常4段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5034, gauge: 0, icdGroup: "normal" },
            { offset: 0.48, label: "通常4段-3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5034, gauge: 0, icdGroup: "normal" },
          ],
        },
      ],
    },
  ],
};
