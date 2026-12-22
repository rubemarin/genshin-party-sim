import type { CharacterDef } from "../../../types/sim";

/**
 * セトス (Sethos) ★4 雷 / 弓
 * 公式仕様 (kqmsim sethos, Lv10):
 * - E (古儀・鳴砂牽雷): 30F(0.50s) / D27F, CD8s (208.08%, 雷粒子2 + 反応時エネ+12)
 * - Q (秘儀・瞑光貫影): 50F(0.83s), CD15s (8秒間 N が瞑光貫影の矢 `sn` (ATK+353.09%EM) へ自動切替)
 * - C (貫影の矢): 252%ATK + 242.21%EM (A4でさらに+700%EM)
 * - N1〜N3: 17/32/63F
 * - C1: 貫影の矢CR+15% / C2: 雷ダメ+30% / C4: チーム熟知+80
 */
export const sethos: CharacterDef = {
  id: "sethos",
  name: "セトス",
  enName: "Sethos",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/sethos.webp",
  energyCost: 60,
  base: { hp: 9787.42, atk: 227.26, def: 559.67, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "wandererstroupe",
  defaultMains: { sands: "em", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "er"],
  passive: ({ slot }) => ({
    dmgBonus: { electro: slot.constellation >= 2 ? 30 : 0 },
    ...(slot.constellation >= 1 ? { categoryCr: { charged: 15 } } : {}),
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "古儀・鳴砂牽雷 (208.1% + 雷粒子2 + 反応エネ+12)",
      kind: "skill",
      duration: 0.5,
      cancelDuration: { dash: 0.45, jump: 0.45 },
      cooldown: 8,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "electro", count: 2 }],
      flatEnergy: [{ offset: 0.4, amount: 12, target: "self" }],
      hits: [
        { offset: 0.35, label: "古儀・鳴砂牽雷", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.0808, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "秘儀・瞑光貫影 (8秒間 N が瞑光貫影の矢へ自動切替 / C4熟知+80)",
      kind: "burst",
      duration: 0.83,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "sethos-c4-em",
          label: "セトスC4: チーム熟知+80",
          target: "party",
          startOffset: 0.8,
          duration: 10,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { em: 80 } : {}),
        },
      ],
      hits: [],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・貫影の矢 (252%ATK + 242.2%EM)",
      kind: "charged",
      duration: 0.85,
      hits: [
        { offset: 0.7, label: "貫影の矢(ATK)", category: "charged", element: "electro", scaleStat: "atk", multiplier: 2.52, gauge: 1, icdGroup: "none" },
        { offset: 0.7, label: "貫影の矢(EM)", category: "charged", element: "electro", scaleStat: "em", multiplier: 2.4221, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N3 可変段数 / Q中は自動で瞑光貫影の矢)",
      kind: "normal",
      duration: 0.28,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.17, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.04, gauge: 0, icdGroup: "sethos-n" }],
        },
        {
          stepDuration: 0.53,
          hits: [
            { offset: 0.2, label: "通常2-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4704, gauge: 0, icdGroup: "sethos-n" },
            { offset: 0.25, label: "通常2-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.526, gauge: 0, icdGroup: "sethos-n" },
          ],
        },
        {
          stepDuration: 1.05,
          hits: [{ offset: 0.65, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4625, gauge: 0, icdGroup: "sethos-n" }],
        },
      ],
    },
    {
      id: "sn",
      shortLabel: "瞑光N(x)",
      name: "瞑光貫影の矢 (Q中自動切替: 重撃扱い ATK + 353.1%EM)",
      kind: "normal",
      hidden: true,
      duration: 0.28,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.28,
          hits: [
            { offset: 0.17, label: "瞑光矢1(ATK)", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.04, gauge: 1, icdGroup: "sethos-sn" },
            { offset: 0.17, label: "瞑光矢1(EM)", category: "charged", element: "electro", scaleStat: "em", multiplier: 3.5309, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 0.53,
          hits: [
            { offset: 0.2, label: "瞑光矢2-1(ATK)", category: "charged", element: "electro", scaleStat: "atk", multiplier: 0.4704, gauge: 1, icdGroup: "sethos-sn" },
            { offset: 0.2, label: "瞑光矢2-1(EM)", category: "charged", element: "electro", scaleStat: "em", multiplier: 3.5309, gauge: 0, icdGroup: "none" },
            { offset: 0.25, label: "瞑光矢2-2(ATK)", category: "charged", element: "electro", scaleStat: "atk", multiplier: 0.526, gauge: 1, icdGroup: "sethos-sn" },
            { offset: 0.25, label: "瞑光矢2-2(EM)", category: "charged", element: "electro", scaleStat: "em", multiplier: 3.5309, gauge: 0, icdGroup: "none" },
          ],
        },
        {
          stepDuration: 1.05,
          hits: [
            { offset: 0.65, label: "瞑光矢3(ATK)", category: "charged", element: "electro", scaleStat: "atk", multiplier: 1.4625, gauge: 1, icdGroup: "sethos-sn" },
            { offset: 0.65, label: "瞑光矢3(EM)", category: "charged", element: "electro", scaleStat: "em", multiplier: 3.5309, gauge: 0, icdGroup: "none" },
          ],
        },
      ],
    },
  ],
};
