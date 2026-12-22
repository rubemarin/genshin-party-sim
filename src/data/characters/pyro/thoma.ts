import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * トーマ (Thoma) ★4 炎 / 長柄武器
 * 公式仕様 (kqmsim thoma, Lv10):
 * - E (烈炎侍立): 44F(0.73s) / D・J32F, CD15s (263.52% + 炎粒子3.5 + シールド)
 * - Q (真紅熾炎の大鎧): 56F(0.93s), CD20s (158.4% + 熾炎崩壊104.4%×15/C2:18 + A4 HP2.2%加算 + C4エネ+15 + C6バフ)
 * - C (重撃): 63F(1.05s) / D・J34F (222.87%)
 * - N1〜N4: 20/27/31/58F
 */
function buildThomaCombos(cons: number): ComboActionDef[] {
  const waveCount = cons >= 2 ? 18 : 15;
  const c6Buff = {
    id: "thoma-c6-na",
    label: "トーマC6: 通常/重撃/落下ダメ+15%",
    target: "party" as const,
    startOffset: 0.3,
    duration: 15,
    dynamic: ({ sourceSlot }: Parameters<NonNullable<NonNullable<ComboActionDef["buffs"]>[number]["dynamic"]>>[0]) =>
      sourceSlot.constellation >= 6
        ? { dmgBonus: { normal: 15, charged: 15, plunge: 15 } }
        : {},
  };

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "烈炎侍立 (263.5% + シールド + 炎粒子3.5)",
      kind: "skill",
      duration: 0.73,
      cancelDuration: { dash: 0.53, jump: 0.53 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 3.5 }],
      buffs: [c6Buff],
      hits: [
        { offset: 0.18, label: "烈炎侍立", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.6352, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `真紅熾炎の大鎧 (通常連動炎追撃${waveCount}回 + C4エネ+15 + C6バフ)`,
      kind: "burst",
      duration: 0.93,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      flatEnergy: cons >= 4 ? [{ offset: 0.5, amount: 15, target: "self" }] : undefined,
      buffs: [c6Buff],
      hits: [
        { offset: 0.67, label: "真紅熾炎の大鎧 初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.584, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "thoma-q-wave",
          label: "熾炎崩壊",
          startOffset: 1.2,
          interval: 1.0,
          count: waveCount,
          requiresNormalAttack: true,
          hit: { label: "熾炎崩壊", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.044, gauge: 1, icdGroup: "thoma-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (222.9%)",
      kind: "charged",
      duration: 1.05,
      cancelDuration: { dash: 0.57, jump: 0.57 },
      hits: [
        { offset: 0.45, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.2287, gauge: 0, icdGroup: "thoma-c" },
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
          hits: [{ offset: 0.22, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8775, gauge: 0, icdGroup: "thoma-n" }],
        },
        {
          stepDuration: 0.45,
          hits: [{ offset: 0.3, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8624, gauge: 0, icdGroup: "thoma-n" }],
        },
        {
          stepDuration: 0.52,
          hits: [
            { offset: 0.17, label: "通常3-1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5296, gauge: 0, icdGroup: "thoma-n" },
            { offset: 0.38, label: "通常3-2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.5296, gauge: 0, icdGroup: "thoma-n" },
          ],
        },
        {
          stepDuration: 0.97,
          hits: [{ offset: 0.33, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.3314, gauge: 0, icdGroup: "thoma-n" }],
        },
      ],
    },
  ];
}

export const thoma: CharacterDef = {
  id: "thoma",
  name: "トーマ",
  enName: "Thoma",
  element: "pyro",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/thoma.webp",
  energyCost: 80,
  base: { hp: 10331.17, atk: 201.78, def: 750.77, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "hpPct", circlet: "hpPct" },
  subStatPriority: ["er", "hpPct", "em", "cr"],
  passive: ({ stats }) => ({
    flatDmg: { burst: stats.hp * 0.022 },
  }),
  combos: buildThomaCombos(0),
  getCombos: buildThomaCombos,
};
