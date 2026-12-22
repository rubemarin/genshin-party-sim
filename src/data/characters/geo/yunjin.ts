import type { CharacterDef } from "../../../types/sim";

/**
 * 雲菫 (Yun Jin) ★4 岩 / 長柄武器
 * 公式仕様 (kqmsim yunjin, Lv10):
 * - E (一回押し): 59F(0.98s) / D49F / J48F, CD9s(C1:7.38s) (DEF268.42%, 岩粒子2.5)
 * - hE (長押し2段): 138F(2.30s) / D・J129F, CD9s(C1:7.38s) (DEF671.04%, 岩粒子3)
 * - Q (破嶂の旌儀): 55F(0.92s) / D42F / J41F, CD15s (ATK439.2% + 飛雲の旗印DEF実数加算 + C2通常+15%)
 * - C (重撃): 57F(0.95s) / D・J29F (240.55%)
 * - N1〜N5: 20/22/31/45/67F
 * - C4: 結晶反応後DEF+20%
 */
export const yunjin: CharacterDef = {
  id: "yunjin",
  name: "雲菫",
  enName: "Yun Jin",
  element: "geo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/yunjin.webp",
  energyCost: 60,
  base: { hp: 10657.42, atk: 191.16, def: 734.39, em: 0 },
  ascension: { er: 26.67 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "defPct", goblet: "defPct", circlet: "defPct" },
  subStatPriority: ["defPct", "er", "cr"],
  passive: ({ slot }) => ({
    defPct: slot.constellation >= 4 ? 20 : 0,
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "旋雲開相・一回押し (DEF268.4% + 岩粒子2.5)",
      kind: "skill",
      duration: 0.98,
      cancelDuration: { dash: 0.82, jump: 0.8 },
      cooldown: 7.38,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "geo", count: 2.5 }],
      hits: [
        { offset: 0.22, label: "旋雲開相", category: "skill", element: "geo", scaleStat: "def", multiplier: 2.6842, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "he",
      shortLabel: "hE",
      name: "旋雲開相・2段チャージ (DEF671.0% + 岩粒子3)",
      kind: "skill",
      duration: 2.3,
      cancelDuration: { dash: 2.15, jump: 2.15 },
      cooldown: 7.38,
      cdGroup: "skill",
      particles: [{ offset: 1.55, element: "geo", count: 3 }],
      hits: [
        { offset: 1.55, label: "旋雲開相・2段", category: "skill", element: "geo", scaleStat: "def", multiplier: 6.7104, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "破嶂の旌儀 (ATK439.2% + 飛雲の旗印 DEF実数加算 + C2通常+15%)",
      kind: "burst",
      duration: 0.92,
      cancelDuration: { dash: 0.7, jump: 0.68 },
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.58, label: "破嶂の旌儀", category: "burst", element: "geo", scaleStat: "atk", multiplier: 4.392, gauge: 2, icdGroup: "none" },
      ],
      buffs: [
        {
          id: "yunjin-q-buff",
          label: "雲菫 Q飛雲の旗印 (通常攻撃へ防御実数加算 + C2通常ダメ+15%)",
          target: "party",
          startOffset: 0.5,
          duration: 12,
          dynamic: ({ sourceStats, sourceSlot, partyElements }) => {
            const distinct = Math.min(4, Math.max(1, new Set(partyElements ?? []).size));
            const a4Bonus = [0, 0.025, 0.05, 0.075, 0.115][distinct] ?? 0.025;
            const baseRate = sourceSlot.constellation >= 3 ? 0.6834 : 0.5789;
            return {
              flatDmg: { normal: sourceStats.def * (baseRate + a4Bonus) },
              ...(sourceSlot.constellation >= 2 ? { dmgBonus: { normal: 15 } } : {}),
            };
          },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (240.6%)",
      kind: "charged",
      duration: 0.95,
      cancelDuration: { dash: 0.48, jump: 0.48 },
      hits: [
        { offset: 0.42, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.4055, gauge: 0, icdGroup: "yunjin-c" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.33,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.33,
          hits: [{ offset: 0.25, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8007, gauge: 0, icdGroup: "yunjin-n" }],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7956, gauge: 0, icdGroup: "yunjin-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.13, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4539, gauge: 0, icdGroup: "yunjin-n" },
            { offset: 0.38, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.544, gauge: 0, icdGroup: "yunjin-n" },
          ],
        },
        {
          stepDuration: 0.75,
          hits: [
            { offset: 0.18, label: "通常4-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.4743, gauge: 0, icdGroup: "yunjin-n" },
            { offset: 0.38, label: "通常4-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5695, gauge: 0, icdGroup: "yunjin-n" },
          ],
        },
        {
          stepDuration: 1.12,
          hits: [{ offset: 0.25, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3311, gauge: 0, icdGroup: "yunjin-n" }],
        },
      ],
    },
  ],
};
