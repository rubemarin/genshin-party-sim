import type { CharacterDef } from "../../../types/sim";

/**
 * スカーク (Skirk) ★5 氷 / 片手剣
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「極悪技・断」: 107.78% / 98.43% / 64.09%×2 / 120.19% / 163.88% / 重撃 132.09%×2
 * - 元素スキル「極悪技・閃」(CT8s, 継続12.5s, 蛇の狡智+45/上限100):
 *   - 七相一閃モード強化通常(氷): 262.56% / 236.81% / 149.69%×2 / 159.20%×2 / 388.68% / 強化重撃 88.06%×3
 * - 元素爆発「極悪技・滅」(CT15s, 蛇の狡智50以上消費): 220.97%×5 + 368.28% + 50超過分(上限12/C2:22)×34.78%
 * - 特殊爆発「極悪技・尽」(七相中): 裂け目吸収 → 凋落効果(通常10ヒット与ダメ +8/12/16/20%)
 * - A1(理の超越): 氷関連反応で2.5s毎「虚境の裂け目」(最大3個)、吸収で狡智+8
 * - A4(万流帰寂): 味方水/氷命中で「死川渡り」(最大3層, 20s) → 七相通常 110/120/170% & 滅 105/115/160%
 * - 固有天賦(武芸伝授): 水/氷のみの編成かつ双方1名以上で、チーム全員の元素スキルLv+1 (×1.06)
 * - C1〜C6: エンジン側 skirkState で動的適用
 */
export const skirk: CharacterDef = {
  id: "skirk",
  name: "スカーク",
  enName: "Skirk",
  element: "cryo",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/skirk.png",
  energyCost: 0,
  base: {
    hp: 12417.35,
    atk: 358.77,
    def: 806.21,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "azurelight",
  defaultArtifactId: "finaleofthedeepgalleries",
  defaultMains: {
    sands: "atkPct",
    goblet: "cryoDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct"],
  passive: () => ({
    // A1/A4/武芸伝授/C1〜C6 はすべてエンジン側 skirkState でリアルタイム計算
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "極悪技・閃 (蛇の狡智+45 + 七相一閃12.5s起動 + 氷粒子4)",
      kind: "skill",
      duration: 0.35,
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "cryo", count: 4 }],
      hits: [
        { offset: 0.2, label: "極悪技・閃 起動", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "極悪技・閃 長押し (蛇の狡智+45 + 虚境の裂け目全吸収 + C1晶刃/C6斬獲得)",
      kind: "skill",
      duration: 0.25,
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 0.25, element: "cryo", count: 4 }],
      hits: [
        { offset: 0.2, label: "極悪技・閃 長押し", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (通常132.09%×2 / 七相中88.06%×3氷 + 裂け目全吸収＆C1晶刃)",
      kind: "charged",
      duration: 0.7,
      hits: [
        { offset: 0.45, label: "スカーク重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.3209, gauge: 0, icdGroup: "skirk-ca" },
        { offset: 0.567, label: "スカーク重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.3209, gauge: 0, icdGroup: "skirk-ca" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "極悪技・滅 (蛇の狡智全消費・50超過分×34.78%加算, 死河の渡り独立乗算, C6 750%/層)",
      kind: "burst",
      duration: 1.683,
      cooldown: 15,
      cdGroup: "burst",
      hits: [
        { offset: 1.817, label: "極悪技・滅 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.2097, gauge: 1, icdGroup: "skirk-q", hits: 5, hitInterval: 0.083 },
        { offset: 2.25, label: "極悪技・滅 最終撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.6828, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q_ext",
      shortLabel: "Q(尽)",
      hidden: true,
      name: "極悪技・尽 (七相一閃中Q: 裂け目吸収→通常10ヒット与ダメ+8/12/16/20% & C2攻撃+70%)",
      kind: "burst",
      duration: 0.65,
      cooldown: 15,
      cdGroup: "burst",
      hits: [
        { offset: 0.35, label: "極悪技・尽", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "222q",
      shortLabel: "222q",
      name: "七相 N2d→N2d→N2→Q(尽) (2.17s / 11F超高速ダッシュ + 裂け目吸収)",
      kind: "normal",
      duration: Number((130 / 60).toFixed(3)),
      cooldown: 15,
      cdGroup: "burst",
      hits: [
        // 1st N2d (0..34F): N1@12F, N2@23F
        { offset: Number((12 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((23 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 2nd N2d (34..68F): N1@46F, N2@57F
        { offset: Number((46 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((57 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 3rd N2 + Q(尽) (68..130F): N1@80F, N2@91F, Q尽@112F
        { offset: Number((80 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((91 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((112 / 60).toFixed(3)), label: "極悪技・尽", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 0, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "223w",
      shortLabel: "223w",
      name: "七相 N2d→N2d→N3w (2.40s / ダッシュ温存用ウォークキャンセル)",
      kind: "normal",
      duration: Number((144 / 60).toFixed(3)),
      hits: [
        // 1st N2d (0..34F)
        { offset: Number((12 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((23 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 2nd N2d (34..68F)
        { offset: Number((46 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((57 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 3rd N3w (68..144F): N1@80F, N2@91F, N3-1@112F, N3-2@124F
        { offset: Number((80 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((91 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((112 / 60).toFixed(3)), label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6409, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((124 / 60).toFixed(3)), label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6409, gauge: 0, icdGroup: "skirk-na" },
      ],
    },
    {
      id: "222c",
      shortLabel: "222c",
      name: "七相 N2d→N2d→N2→C (2.43s / 重撃で裂け目再吸収)",
      kind: "normal",
      duration: Number((146 / 60).toFixed(3)),
      hits: [
        // 1st N2d (0..34F)
        { offset: Number((12 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((23 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 2nd N2d (34..68F)
        { offset: Number((46 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((57 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 3rd N2 + CA (68..146F): N1@80F, N2@91F, CA1@120F, CA2@129F (CA3 injected)
        { offset: Number((80 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((91 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((120 / 60).toFixed(3)), label: "スカーク重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.3209, gauge: 0, icdGroup: "skirk-ca" },
        { offset: Number((129 / 60).toFixed(3)), label: "スカーク重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 1.3209, gauge: 0, icdGroup: "skirk-ca" },
      ],
    },
    {
      id: "222",
      shortLabel: "222",
      name: "七相 N2d→N2d→N2 (1.52s / 締めコンボ)",
      kind: "normal",
      duration: Number((91 / 60).toFixed(3)),
      hits: [
        // 1st N2d (0..34F)
        { offset: Number((12 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((23 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 2nd N2d (34..68F)
        { offset: Number((46 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((57 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
        // 3rd N2 (68..91F)
        { offset: Number((80 / 60).toFixed(3)), label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
        { offset: Number((91 / 60).toFixed(3)), label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜5段・七相一閃中は氷強化倍率・上限超過時は自動で5)",
      kind: "normal",
      duration: 0.25,
      hits: [
        { offset: 0.167, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.25,
          hits: [{ offset: 0.167, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0778, gauge: 0, icdGroup: "skirk-na" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.183, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9843, gauge: 0, icdGroup: "skirk-na" }],
        },
        {
          stepDuration: 0.517,
          hits: [
            { offset: 0.183, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6409, gauge: 0, icdGroup: "skirk-na" },
            { offset: 0.383, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6409, gauge: 0, icdGroup: "skirk-na" },
          ],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.183, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2019, gauge: 0, icdGroup: "skirk-na" }],
        },
        {
          stepDuration: 0.85,
          hits: [{ offset: 0.417, label: "通常5段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.6388, gauge: 0, icdGroup: "skirk-na" }],
        },
      ],
    },
  ],
};
