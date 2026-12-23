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
      name: "懸狩り・宙の遊猟 (リンク起動 + 草粒子5)",
      kind: "skill",
      duration: 0.483,
      cooldown: 18,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "dendro", count: 5 }],
      hits: [],
    },
    {
      id: "loop",
      shortLabel: "円軌道",
      hidden: true,
      name: "円軌道射撃 (103.10%×2 草スキル扱い)",
      kind: "skill",
      duration: 0.667,
      hits: [
        { offset: 0.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop" },
        { offset: 0.633, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop" },
      ],
    },
    {
      id: "se",
      shortLabel: "sE",
      name: "廻狩貫鱗砲 (1237.39% + A4狩人の心得 + C1/C2/C6)",
      kind: "skill",
      duration: 0.983,
      hits: [
        { offset: 0.667, label: "廻狩貫鱗砲", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n2se",
      shortLabel: "N2sE",
      name: "円軌道射撃×2→廻狩貫鱗砲 (1.65s: 103.1%×2 + 1237.4%)",
      kind: "skill",
      duration: 1.65,
      hits: [
        { offset: 0.5, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop" },
        { offset: 0.633, label: "円軌道射撃", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop" },
        { offset: 1.334, label: "廻狩貫鱗砲", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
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
        { offset: 2.417, label: "アハウ召喚", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.412, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kinich-dragon-breath",
          label: "アハウ龍息",
          startOffset: 4.217,
          interval: 2.4,
          count: 5,
          hit: { label: "龍の息", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.1732, gauge: 1, icdGroup: "kinich-q" },
        },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (95.71%×3)",
      kind: "charged",
      duration: 1.183,
      hits: [
        { offset: 1.183, label: "重撃-1", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9571, gauge: 0, icdGroup: "none" },
        { offset: 1.583, label: "重撃-2", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9571, gauge: 0, icdGroup: "none" },
        { offset: 1.983, label: "重撃-3", category: "charged", element: "physical", scaleStat: "atk", multiplier: 0.9571, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "nx",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段・上限超過時は自動で3)",
      kind: "normal",
      duration: 0.5,
      hits: [
        { offset: 0.35, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.9567, gauge: 0, icdGroup: "normal" },
      ],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.35, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.9567, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 0.683,
          hits: [{ offset: 0.367, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.6388, gauge: 0, icdGroup: "normal" }],
        },
        {
          stepDuration: 1.25,
          hits: [{ offset: 0.733, label: "通常3段", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.4412, gauge: 0, icdGroup: "normal" }],
        },
      ],
    },
  ],
};
