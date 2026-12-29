import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 嘉明 (Gaming) ★4 炎 / 両手剣
 * 公式仕様 (kqmsim gaming, Lv10 / C3 E Lv13 / C5 Q Lv13):
 * - E (瑞獣登楼→踏雲献瑞): 23F+52F(1.25s), CD6s (Lv10: 414.72% / C3 Lv13: 489.6% 落下 + 炎粒子2)
 *   - Q後13.5秒間はウェンツァイ回収で E が自動的に `se` (CTなし連続E落下) へ切替！
 * - Q (璨焔金猊の舞): 77F(1.28s), CD15s (Lv10: 666.72% / C5 Lv13: 787.1%)
 * - N1〜N4: 30/32/79/87F
 * - C2: 超過回復ATK+20% / C3: E Lv+3 / C4: 踏雲献瑞エネ回復 / C5: Q Lv+3 / C6: 落下CR+20%/CD+40%
 */
function buildGamingCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 4.896 : 4.1472;
  const qMult = cons >= 5 ? 7.871 : 6.6672;
  return [
    {
      id: "e",
      shortLabel: "E wait(x) P",
      name: `瑞獣登楼→wait(x)F→踏雲献瑞 (${(eMult * 100).toFixed(1)}%落下 + 炎粒子2 / 75F+xF / Q中は自動CTリセット)`,
      kind: "skill",
      duration: 1.25, // 23F(E→P) + 52F(P→次E) = 75F (+ xF)
      cooldown: 6,
      cdGroup: "skill",
      customWaitMeta: { prefix: "E wait(", suffix: ") P", defaultFrames: 17, maxFrames: 120 },
      particles: [{ offset: 0.917, element: "pyro", count: 2 }],
      hits: [
        { offset: 0.917, label: "踏雲献瑞", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: eMult, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "se",
      shortLabel: "E wait(x) P",
      name: "踏雲献瑞 (Qウェンツァイ回収・wait(x)F連続E落下 / 自動切替)",
      kind: "skill",
      hidden: true,
      duration: 1.25, // 75F (+ xF)
      customWaitMeta: { prefix: "E wait(", suffix: ") P", defaultFrames: 17, maxFrames: 120 },
      particles: [{ offset: 0.917, element: "pyro", count: 1.15 }],
      hits: [
        { offset: 0.917, label: "踏雲献瑞", category: "plunge", element: "pyro", scaleStat: "atk", multiplier: eMult, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `璨焔金猊の舞 (${(qMult * 100).toFixed(1)}% + 13.5s間 E 自動CTリセット)`,
      kind: "burst",
      duration: 1.05, // 本家 burstFrames[Skill] = 63F
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.0, label: "ウェンツァイ激突", category: "burst", element: "pyro", scaleStat: "atk", multiplier: qMult, gauge: 1, icdGroup: "none" },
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
  ];
}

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
  combos: buildGamingCombos(0),
  getCombos: buildGamingCombos,
};
