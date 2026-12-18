import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * キャンディス (Candace) ★4 水 / 長柄武器
 * 公式仕様 (kqmsim candace):
 * - E (聖儀・蒼鷺による庇護): HP参照 21.6%(単押し) / 34.2%(長押し) + 水粒子2.5(長押し3)
 * - Q (聖儀・灰鴒の呼び潮): HP参照 11.9% + 出場キャラの通常攻撃元素ダメ+20% + A4(HP1000毎+0.5%) (9s、C1で12s)
 * - C6: 爆発中、出場キャラの通常攻撃命中で2.3s毎にHP15%の水範囲追撃
 */
function buildCandaceCombos(cons: number): ComboActionDef[] {
  const qDur = cons >= 1 ? 12 : 9;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "聖儀・蒼鷺による庇護 (HP21.6% + 水粒子2.5)",
      kind: "skill",
      duration: 0.42,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "hydro", count: 2.5 }],
      hits: [
        { offset: 0.35, label: "聖儀・蒼鷺による庇護", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.216, gauge: 1, icdGroup: "none" },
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
      id: "n3c",
      shortLabel: "N3C",
      name: "通常連撃 + 重撃",
      kind: "normal",
      duration: 2.2,
      hits: [
        { offset: 0.3, label: "通常連撃", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.2019, gauge: 0, icdGroup: "candace-n", hits: 4, hitInterval: 0.42 },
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
  combos: buildCandaceCombos(0),
  getCombos: buildCandaceCombos,
};
