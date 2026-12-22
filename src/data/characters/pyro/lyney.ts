import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * リネ (Lyney) ★5 炎 / 弓
 * KQMsim (lyney) 準拠:
 * - E (ビウィルダー・ライト): 41F (Swap), CD15s, 300.96% (+プロップ層数×95.76%はエンジン側動的加算) + 炎粒子5
 * - Q (大魔術・ミラクルパレード): 1.92s (即キャンセル運用), CD15s, 60族, 277.2% + 花火745.2% + 召喚ハット花火381.6%
 * - C (プロップアロー): 111F (1.85s, D/J 1.7s), 311.04% + プロップ花火381.6% (C1追加ハット/C6 80%追撃)
 * - N(x) (通常4段): 22/24/39/59F
 * - A4: 炎付着敵へ+60%+他炎×20%, C1: 追加ハット, C2: 出場2s毎CD+20%×3, C3: 通常Lv+3, C4: 敵炎耐性-20%(6s), C5: Q Lv+3, C6: 重撃追撃
 */
function buildLyneyCombos(cons: number): ComboActionDef[] {
  const naMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "ビウィルダー・ライト (301% + プロップ層数×95.7% + 炎粒子5)",
      kind: "skill",
      duration: 0.683,
      cancelDuration: { dash: 0.717, jump: 0.7, walk: 0.7 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.3, element: "pyro", count: 5 }],
      hits: [
        { offset: 0.3, label: "ビウィルダー・ライト", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.0096, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "大魔術・ミラクルパレード (277.2% + 花火745.2% + ハット花火 + プロップ+1)",
      kind: "burst",
      duration: 1.917,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.9, label: "大魔術・ミラクルパレード", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((2.772 * qMult).toFixed(4)), gauge: 2, icdGroup: "none" },
        { offset: 1.7, label: "ミラクルパレード 花火", category: "burst", element: "pyro", scaleStat: "atk", multiplier: Number((7.452 * qMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 1.9, label: "プロップ花火 (Q召喚)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: Number((3.816 * naMult).toFixed(4)), gauge: 1, icdGroup: "lyney-hat" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "プロップアロー (311% + プロップ花火381.6% + プロップ+1)",
      kind: "charged",
      duration: 1.85,
      cancelDuration: { dash: 1.7, jump: 1.7 },
      hits: [
        { offset: 1.65, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: Number((3.1104 * naMult).toFixed(4)), gauge: 1, icdGroup: "none" },
        { offset: 1.85, label: "プロップ花火", category: "charged", element: "pyro", scaleStat: "atk", multiplier: Number((3.816 * naMult * (cons >= 6 ? 1.8 : 1.0)).toFixed(4)), gauge: 1, icdGroup: "lyney-hat" },
        ...(cons >= 1
          ? [{ offset: 1.95, label: "C1 追加ハット花火", category: "charged" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: Number((3.816 * 0.25 * naMult).toFixed(4)), gauge: 1, icdGroup: "lyney-hat" }]
          : []),
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.367,
      hits: [
        { offset: 0.25, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.7667 * naMult).toFixed(4)), gauge: 0, icdGroup: "none" },
      ],
      normalSequence: [
        {
          stepDuration: 0.367,
          hits: [{ offset: 0.25, label: "通常1段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.7667 * naMult).toFixed(4)), gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.25, label: "通常2段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.7514 * naMult).toFixed(4)), gauge: 0, icdGroup: "none" }],
        },
        {
          stepDuration: 0.65,
          hits: [
            { offset: 0.3, label: "通常3段-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.5389 * naMult).toFixed(4)), gauge: 0, icdGroup: "none" },
            { offset: 0.45, label: "通常3段-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((0.5389 * naMult).toFixed(4)), gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.983,
          hits: [{ offset: 0.55, label: "通常4段", category: "normal", element: "physical", scaleStat: "atk", multiplier: Number((1.1254 * naMult).toFixed(4)), gauge: 0, icdGroup: "none" }],
        },
      ],
    },
  ];
}

export const lyney: CharacterDef = {
  id: "lyney",
  name: "リネ",
  enName: "Lyney",
  element: "pyro",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/lyney.png",
  energyCost: 60,
  base: {
    hp: 11021.32,
    atk: 318.11,
    def: 537.99,
    em: 0,
  },
  ascension: {
    cr: 19.2,
  },
  defaultWeaponId: "thefirstgreatmagic",
  defaultArtifactId: "marechausseehunter",
  defaultMains: {
    sands: "atkPct",
    goblet: "pyroDmg",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct"],
  passive: () => ({
    // A4(炎付着時ダメ)・C2(出場2s毎CD+20%×3)・C4(重撃6s炎耐性-20%)はエンジン側でリアルタイム計算
  }),
  combos: buildLyneyCombos(0),
  getCombos: buildLyneyCombos,
};
