import type { CharacterDef } from "../../../types/sim";

/**
 * 嘉明 (Gaming) ★4 炎 / 両手剣
 * 公式仕様 (kqmsim gaming, Lv10):
 * - E (瑞獣登楼→踏雲献瑞): 23F+52F(1.25s), CD6s (414.72%落下 + 炎粒子2)
 *   - Q後13.5秒間はウェンツァイ回収で E が自動的に `se` (CTなし連続E落下) へ切替！
 * - Q (璨焔金猊の舞): 77F(1.28s), CD15s (666.72%)
 * - N1〜N4: 30/32/79/87F
 * - C2: 超過回復ATK+20% / C4: 踏雲献瑞エネ回復 / C6: 落下CR+20%/CD+40%
 */
export const gaming: CharacterDef = {
  id: "gaming",
  name: "嘉明",
  enName: "Gaming",
  element: "pyro",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/gaming.png",
  energyCost: 60,
  base: { hp: 11418.66, atk: 301.6, def: 703, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "fruitfulhook",
  defaultArtifactId: "crimsonwitchofflames",
  defaultMains: { sands: "em", goblet: "pyroDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 2 ? 20 : 0,
    ...(slot.constellation >= 6
      ? { categoryCr: { plunge: 20 }, categoryCd: { plunge: 40 } }
      : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 14 : 0),
  combos: [
    {
      id: "e",
      shortLabel: "E落下",
      name: "瑞獣登楼・踏雲献瑞 (414.7%落下 + 炎粒子2 / Q中は自動CTリセット)",
      kind: "skill",
      duration: 1.45,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.9, element: "pyro", count: 2 }],
      hits: [
        { offset: 0.9, label: "踏雲献瑞", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "E落下",
      name: "踏雲献瑞 (Qウェンツァイ回収・氷付着待ち連続E落下 / 自動切替)",
      kind: "skill",
      hidden: true,
      duration: 1.98,
      particles: [{ offset: 1.05, element: "pyro", count: 1.15 }],
      hits: [
        { offset: 1.05, label: "踏雲献瑞", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: 4.1472, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "璨焔金猊の舞 (666.7% + 13.5s間 E 自動CTリセット)",
      kind: "burst",
      duration: 1.28,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.85, label: "ウェンツァイ激突", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 6.6672, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "高空落下攻撃 (316.7%)",
      kind: "normal",
      duration: 1.15,
      cancelDuration: { dash: 0.77 },
      hits: [
        { offset: 0.77, label: "高空落下攻撃", category: "plunge", element: "physical", scaleStat: "atk", multiplier: 3.1669, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.42, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.6576, gauge: 0, icdGroup: "gaming-n" }],
        },
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.3, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5625, gauge: 0, icdGroup: "gaming-n" }],
        },
        {
          stepDuration: 1.32,
          hits: [{ offset: 0.57, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.1081, gauge: 0, icdGroup: "gaming-n" }],
        },
        {
          stepDuration: 1.45,
          hits: [{ offset: 0.8, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 2.5292, gauge: 0, icdGroup: "gaming-n" }],
        },
      ],
    },
  ],
};
