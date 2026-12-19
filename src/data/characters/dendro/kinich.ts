import type { CharacterDef } from "../../../types/sim";

/**
 * キィニチ (Kinich) ★5 草 / 両手剣
 * LUNABASE 仕様準拠 (Lv90 / 天賦Lv10):
 * - 通常攻撃「武闘術・白夜」: 195.67% / 163.88% / 244.12% / 重撃 95.71%×3
 * - 元素スキル「懸狩り・宙の遊猟」(CT18s, 継続10s, 草粒子5):
 *   - 円軌道射撃 103.10%×2 / 廻狩貫鱗砲 1237.39%
 * - 元素爆発「偉大なる聖龍を崇拝せよ」(CT18s, エネ70, 継続15s): 241.20% + 龍の息 217.32%×5
 * - A4(焔霊の契約): 夜魂バースト毎に「狩人の心得」1層(15s, 最大2層) → 廻狩貫鱗砲で全消費し +320%ATK/層
 * - C1〜C6: エンジン側 kinichState で動的適用 (C4エネ+15は constellationEnergy)
 */
export const kinich: CharacterDef = {
  id: "kinich",
  name: "キィニチ",
  enName: "Kinich",
  element: "dendro",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/kinich.png",
  energyCost: 70,
  base: {
    hp: 12858.21,
    atk: 332.46,
    def: 801.6,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  defaultWeaponId: "fangofthemountainking",
  defaultArtifactId: "obsidiancodex",
  defaultMains: {
    sands: "atkPct",
    goblet: "dendroDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct"],
  passive: ({ slot }) => ({
    // C4: 元素爆発与ダメージ+70% (A4/C1/C2/C3/C5/C6 はエンジン側 kinichState で動的適用)
    ...(slot.constellation >= 4 ? { dmgBonus: { burst: 70 } } : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0), // C4: 2.8s毎+5 (10s中で3回=+15)
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "懸狩り・宙の遊猟 (リンク起動 + 円軌道射撃103.1%×2 + 草粒子5)",
      kind: "skill",
      duration: 0.7,
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "dendro", count: 5 }],
      hits: [
        { offset: 0.3, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop" },
        { offset: 0.48, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "偉大なる聖龍を崇拝せよ (241.2% + 龍の息217.32%×5)",
      kind: "burst",
      duration: 2.1,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.0, label: "アハウ召喚", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.412, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kinich-dragon-breath",
          label: "アハウ龍息",
          startOffset: 3.0,
          interval: 2.4,
          count: 5,
          hit: { label: "龍の息", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.1732, gauge: 1, icdGroup: "kinich-q" },
        },
      ],
    },
    {
      id: "e_4cannon",
      shortLabel: "E 4砲",
      name: "懸狩り・宙の遊猟 (円軌道射撃×12 + 廻狩貫鱗砲1237.39%×4 + A4狩人の心得 + 草粒子5)",
      kind: "skill",
      duration: 10.83,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 1.8, element: "dendro", count: 5 }],
      hits: [
        { offset: 0.6, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
        { offset: 2.1, label: "廻狩貫鱗砲(1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 3.0, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
        { offset: 4.5, label: "廻狩貫鱗砲(2)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 5.4, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
        { offset: 6.9, label: "廻狩貫鱗砲(3)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 7.8, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
        { offset: 9.3, label: "廻狩貫鱗砲(4)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "e_5cannon",
      shortLabel: "E 5砲",
      name: "懸狩り・宙の遊猟 (円軌道射撃×10 + 廻狩貫鱗砲1237.39%×5 + A4狩人の心得 + 草粒子5)",
      kind: "skill",
      duration: 10.6,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 1.8, element: "dendro", count: 5 }],
      hits: [
        { offset: 0.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
        { offset: 1.7, label: "廻狩貫鱗砲(1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 2.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
        { offset: 3.7, label: "廻狩貫鱗砲(2)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 4.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
        { offset: 5.7, label: "廻狩貫鱗砲(3)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 6.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
        { offset: 7.7, label: "廻狩貫鱗砲(4)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        { offset: 8.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
        { offset: 9.7, label: "廻狩貫鱗砲(5)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (95.71%×3)",
      kind: "charged",
      duration: 1.1,
      hits: [
        { offset: 0.35, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9571, gauge: 0, icdGroup: "none" },
        { offset: 0.6, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9571, gauge: 0, icdGroup: "none" },
        { offset: 0.85, label: "重撃-3", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9571, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
      kind: "normal",
      duration: 0.5,
      hits: [
        { offset: 0.3, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.9567, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.3, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.9567, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.52,
          hits: [{ offset: 0.3, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.6388, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.68,
          hits: [{ offset: 0.4, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.4412, gauge: 0, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
