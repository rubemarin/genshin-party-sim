import type { CharacterDef } from "../../../types/sim";

/**
 * ドゥリン (Durin) ★5 炎 / 片手剣
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「輝炎の翼斬り」: 1段90.24% / 2段81.06% / 3段57.65%+57.65% / 4段140.65% / 重撃224.23%
 * - 元素スキル「二元術式・融合精錬」(CT12s, エネ+33, 炎粒子4):
 *   - 変転・純白の正: 190.08% (30s)
 *   - 変転・漆黒の否: 130.03%+95.76%+116.35% (30s)
 * - 元素爆発 (CT18s, エネ70, 継続20s):
 *   - 純白の法則・変転する光: 初撃 214.13%+173.52%+201.31% / 白焔の龍 170.35%×20
 *   - 漆黒の法則・燻る星: 初撃 225.79%+183.17%+201.31% / 黒蝕の龍 233.71%×16
 * - A1(顕現せし光霊) + 魔導秘儀(2名以上で効果1.75倍):
 *   - 白焔の龍: 燃焼/過負荷/炎拡散/炎結晶/燃焼中炎草命中後6s、炎+関与元素耐性-20%(-35%)
 *   - 黒蝕の龍: 自身の蒸発・溶解反応ダメ+40%(+70%)
 * - A4(混沌を創りし闇夜): 爆発後20s「原象」10層、龍追撃消費でATK100毎+3%(最大+75%)独立乗算
 * - C1〜C6: エンジン側 durinState で動的適用 (C4 爆発ダメ+40%は常時パッシブ)
 */
export const durin: CharacterDef = {
  id: "durin",
  name: "ドゥリン",
  enName: "Durin",
  element: "pyro",
  weaponType: "sword",
  rarity: 5,
  icon: "assets/characters/durin.webp",
  energyCost: 70,
  base: {
    hp: 12429.6,
    atk: 346.81,
    def: 822.35,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "athameartis",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
    sands: "atkPct",
    goblet: "pyroDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: ({ slot }) => ({
    // C4: 元素爆発ダメージ+40% (その他 A1/A4/C1/C2/C3/C4非消費/C5/C6 はエンジン側 durinState で動的適用)
    ...(slot.constellation >= 4 ? { dmgBonus: { burst: 40 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "二元術式・融合精錬 (自動純白/漆黒 + エネ+33 + 炎粒子4)",
      kind: "skill",
      duration: 0.65,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
      hits: [
        { offset: 0.35, label: "白炎スキル", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "2e",
      shortLabel: "2E",
      name: "変転・純白の正 (E→E: 190.08% + 純白の正30s + エネ+33 + 炎粒子4)",
      kind: "skill",
      duration: 1.0,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
      hits: [
        { offset: 0.6, label: "変転・純白の正", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.9008, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "en",
      shortLabel: "EN",
      name: "変転・漆黒の否 (E→N: 130.03%+95.76%+116.35% + 漆黒の否30s + エネ+33 + 炎粒子4)",
      kind: "skill",
      duration: 1.1,
      cooldown: 12,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 4 }],
      flatEnergy: [{ offset: 0.4, amount: 33, target: "self" }],
      hits: [
        { offset: 0.45, label: "変転・漆黒の否 #1", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.3003, gauge: 1, icdGroup: "durin-e" },
        { offset: 0.65, label: "変転・漆黒の否 #2", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.9576, gauge: 1, icdGroup: "durin-e" },
        { offset: 0.85, label: "変転・漆黒の否 #3", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.1635, gauge: 1, icdGroup: "durin-e" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "純白の法則 / 漆黒の法則 (白焔20連 / 黒蝕16連 + A1/A4/C1〜C6)",
      kind: "burst",
      duration: 1.7,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [],
      hits: [
        { offset: 1.3, label: "ドゥリン爆発 1段", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.1413, gauge: 1, icdGroup: "durin-q" },
        { offset: 1.5, label: "ドゥリン爆発 2段", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7352, gauge: 1, icdGroup: "durin-q" },
        { offset: 1.7, label: "ドゥリン爆発 3段", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.0131, gauge: 1, icdGroup: "durin-q" },
      ],
      offFields: [
        {
          id: "durin-dragon-dot",
          label: "白焔/黒蝕の龍 追撃",
          startOffset: 2.6,
          interval: 1.0,
          count: 20,
          hit: { label: "ドゥリン龍追撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.7035, gauge: 1, icdGroup: "durin-white" },
        },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (224.23%)",
      kind: "charged",
      duration: 0.85,
      hits: [
        { offset: 0.45, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.2423, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段・上限超過時は自動で4)",
      kind: "normal",
      duration: 0.4,
      hits: [
        { offset: 0.25, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9024, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9024, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.36,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8106, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.2, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5765, gauge: 0, icdGroup: "normal" },
            { offset: 0.38, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5765, gauge: 0, icdGroup: "normal" },
          ],
        },
        {
          stepDuration: 0.62,
          hits: [{ offset: 0.35, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4065, gauge: 0, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
