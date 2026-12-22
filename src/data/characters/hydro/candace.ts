import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * キャンディス (Candace) ★4 水 / 長柄武器
 * 公式仕様 (kqmsim candace, Lv10):
 * - E (一回押し): 25F(0.42s), CD6s (HP21.6%, 水粒子2.5)
 * - hE (長押し): 110F(1.83s), CD9s(C4:6s) (HP34.27%, 水粒子3)
 * - Q (聖儀・灰鴒の呼び潮): 49F(0.82s), CD15s (HP11.9% + 通常ダメ+20%+A4 HP連動 + C6水波追撃)
 * - C (重撃): 51F(0.85s) / D29F / J28F (245.48%)
 * - N1〜N4: 20/33/48/69F
 */
function buildCandaceCombos(cons: number): ComboActionDef[] {
  const qDur = cons >= 1 ? 12 : 9;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "聖儀・蒼鷺による庇護・一回押し (HP21.6% + 水粒子2.5)",
      kind: "skill",
      duration: 0.42,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.27, element: "hydro", count: 2.5 }],
      hits: [
        { offset: 0.27, label: "聖儀・蒼鷺による庇護", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.216, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "聖儀・蒼鷺による庇護・長押し (HP34.3% + 水粒子3)",
      kind: "skill",
      duration: 1.83,
      cooldown: cons >= 4 ? 6 : 9,
      cdGroup: "skill",
      particles: [{ offset: 1.52, element: "hydro", count: 3 }],
      hits: [
        { offset: 1.52, label: "聖儀・蒼鷺による庇護(長押し)", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.3427, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `聖儀・灰鴒の呼び潮 (通常ダメ+20%&A4 HP連動 ${qDur}s + C6水追撃)`,
      kind: "burst",
      duration: 0.82,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "candace-q-na",
          label: "キャンディスQ+A4: 通常攻撃ダメバフ",
          target: "active",
          startOffset: 0.4,
          duration: qDur,
          dynamic: ({ sourceStats }) => ({
            dmgBonus: { normal: 20 + (sourceStats.hp / 1000) * 0.5 },
          }),
        },
      ],
      hits: [
        { offset: 0.55, label: "聖儀・灰鴒の呼び潮", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.119, gauge: 1, icdGroup: "none" },
      ],
      offFields:
        cons >= 6
          ? [
              {
                id: "candace-c6-wave",
                label: "キャンディスC6 水波追撃",
                startOffset: 2.0,
                interval: 2.3,
                count: Math.floor(qDur / 2.3),
                requiresNormalAttack: true,
                hit: { label: "C6 水波追撃", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.15, gauge: 1, icdGroup: "none" },
              },
            ]
          : undefined,
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (245.5%)",
      kind: "charged",
      duration: 0.85,
      cancelDuration: { dash: 0.48, jump: 0.47 },
      hits: [
        { offset: 0.42, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.4548, gauge: 0, icdGroup: "candace-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.18, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2019, gauge: 0, icdGroup: "candace-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.27, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2087, gauge: 0, icdGroup: "candace-n" }],
        },
        {
          stepDuration: 0.8,
          hits: [
            { offset: 0.27, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7015, gauge: 0, icdGroup: "candace-n" },
            { offset: 0.65, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8574, gauge: 0, icdGroup: "candace-n" },
          ],
        },
        {
          stepDuration: 1.15,
          hits: [{ offset: 0.72, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.8768, gauge: 0, icdGroup: "candace-n" }],
        },
      ],
    },
  ];
}

export const candace: CharacterDef = {
  id: "candace",
  name: "キャンディス",
  enName: "Candace",
  element: "hydro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/candace.webp",
  energyCost: 60,
  base: { hp: 10874.91, atk: 212.4, def: 682.52, em: 0 },
  ascension: { hpPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["er", "hpPct", "cr", "cd"],
  passive: ({ slot }) => ({
    hpPct: slot.constellation >= 2 ? 20 : 0,
  }),
  combos: buildCandaceCombos(0),
  getCombos: buildCandaceCombos,
};
