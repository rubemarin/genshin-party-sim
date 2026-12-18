import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * トーマ (Thoma) ★4 炎 / 長柄武器
 * 公式仕様 (kqmsim thoma):
 * - E (烈炎侍立): 263.5% ATK + 炎粒子3.5 + シールド (CD15s)
 * - Q (真紅熾炎の大鎧): 初撃158.4% ATK + 通常攻撃連動の熾炎崩壊追撃(104.4% ATK + A4 HP2.2%加算, 1s毎×15回, C2で18回, CD20s)
 * - C4: 爆発発動時エネルギー+15回復
 * - C6: シールド獲得/更新時、チーム全員の通常・重撃・落下攻撃ダメ+15%(6s)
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
      name: "烈炎侍立 (シールド + 炎粒子3.5)",
      kind: "skill",
      duration: 0.73,
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "pyro", count: 3.5 }],
      buffs: [c6Buff],
      hits: [
        { offset: 0.35, label: "烈炎侍立", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.6352, gauge: 1, icdGroup: "none" },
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
        { offset: 0.55, label: "真紅熾炎の大鎧 初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.584, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "thoma-q-wave",
          label: "熾炎崩壊",
          startOffset: 1.2,
          interval: 1.0,
          count: waveCount,
          requiresNormalAttack: true,
          hit: {
            label: "熾炎崩壊",
            category: "burst",
            element: "pyro",
            scaleStat: "atk",
            multiplier: 1.044,
            gauge: 1,
            icdGroup: "thoma-q",
          },
        },
      ],
    },
    {
      id: "n3c",
      shortLabel: "N3C",
      name: "通常連撃 + 重撃",
      kind: "normal",
      duration: 2.2,
      hits: [
        { offset: 0.3, label: "通常連撃", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8775, gauge: 0, icdGroup: "thoma-n", hits: 4, hitInterval: 0.42 },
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
    flatDmg: { burst: stats.hp * 0.022 }, // A4: 熾炎崩壊にトーマHP上限の2.2%を加算
  }),
  combos: buildThomaCombos(0),
  getCombos: buildThomaCombos,
};
