import type { CharacterDef } from "../../../types/sim";

/**
 * イルーガ (Illuga) ★4 岩 / 長柄武器
 * 公式仕様 (kqmsim illuga, Lv10):
 * - E (一回押し): 36F(0.60s), CD15s (868.61%EM + 434.30%DEF, 岩粒子4)
 * - hE (長押し): 49F(0.82s), CD15s (1085.76%EM + 542.88%DEF, 岩粒子4)
 * - Q: 62F(1.03s), CD15s (1488.96%EM + 744.48%DEF + 月結晶+567%EM/岩+84%EM実数加算 + 会心・熟知バフ)
 * - C (重撃): 61F(1.02s) / D・J23F (219.47%)
 * - N1〜N4: 14/21/45/66F
 */
export const illuga: CharacterDef = {
  id: "illuga",
  name: "イルーガ",
  enName: "Illuga",
  element: "geo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/illuga.webp",
  energyCost: 60,
  base: { hp: 11962.41, atk: 191.16, def: 813.57, em: 0 },
  ascension: { em: 96 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "silkenmoonsserenade",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "元素スキル・一回押し (868.6%EM + 434.3%DEF + 岩粒子4)",
      kind: "skill",
      duration: 0.6,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.45, element: "geo", count: 4 }],
      hits: [
        { offset: 0.45, label: "イルーガ E(EM)", category: "skill", element: "geo", scaleStat: "em", multiplier: 8.6861, gauge: 1, icdGroup: "none" },
        { offset: 0.45, label: "イルーガ E(DEF)", category: "skill", element: "geo", scaleStat: "def", multiplier: 4.343, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "元素スキル・長押し (1085.8%EM + 542.9%DEF + 岩粒子4)",
      kind: "skill",
      duration: 0.82,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.6, element: "geo", count: 4 }],
      hits: [
        { offset: 0.6, label: "イルーガ hE(EM)", category: "skill", element: "geo", scaleStat: "em", multiplier: 10.8576, gauge: 1, icdGroup: "none" },
        { offset: 0.6, label: "イルーガ hE(DEF)", category: "skill", element: "geo", scaleStat: "def", multiplier: 5.4288, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "元素爆発 (月結晶+567%EM実数加算 + 岩+84%EM + 会心/熟知配布)",
      kind: "burst",
      duration: 1.03,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "illuga-q-lcr",
          label: "イルーガQ+A1+A4: 月結晶実数加算567%EM & 会心/熟知配布",
          target: "party",
          startOffset: 0.4,
          duration: 20,
          dynamic: ({ sourceStats, sourceSlot }) => {
            const isC6 = sourceSlot.constellation >= 6;
            return {
              flatDmg: {
                lunarCrystallize: sourceStats.em * (4.0666 + 1.6),
                geo: sourceStats.em * (0.6048 + 0.24),
              },
              cr: isC6 ? 10 : 5,
              cd: isC6 ? 30 : 10,
              em: isC6 ? 80 : 50,
            };
          },
        },
      ],
      hits: [
        { offset: 0.8, label: "イルーガ Q(EM)", category: "burst", element: "geo", scaleStat: "em", multiplier: 14.8896, gauge: 1, icdGroup: "none" },
        { offset: 0.8, label: "イルーガ Q(DEF)", category: "burst", element: "geo", scaleStat: "def", multiplier: 7.4448, gauge: 0, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (219.5%)",
      kind: "charged",
      duration: 1.02,
      cancelDuration: { dash: 0.38, jump: 0.38 },
      hits: [
        { offset: 0.38, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.1947, gauge: 0, icdGroup: "illuga-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.23,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.23,
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9363, gauge: 0, icdGroup: "illuga-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.27, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9592, gauge: 0, icdGroup: "illuga-n" }],
        },
        {
          stepDuration: 0.75,
          hits: [
            { offset: 0.33, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6214, gauge: 0, icdGroup: "illuga-n" },
            { offset: 0.53, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.6214, gauge: 0, icdGroup: "illuga-n" },
          ],
        },
        {
          stepDuration: 1.1,
          hits: [{ offset: 0.72, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.5078, gauge: 0, icdGroup: "illuga-n" }],
        },
      ],
    },
  ],
};
