import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 行秋 (Xingqiu) ★4 水 / 片手剣
 * 公式仕様 (kqmsim xingqiu):
 * - A4: 水元素ダメージ+20%
 * - C2: 剣雨継続+3s (15s→18s)、剣雨命中で敵の水耐性-15%(4s)
 * - C4: 爆発継続中、画雨籠山(E)のダメージ1.5倍(独立乗算)
 * - C6: 剣雨2→3→5本(平均3.33本、C6未満は2→3本平均2.5本)＆3回目毎にエネルギー+3
 */
function buildXingqiuCombos(cons: number): ComboActionDef[] {
  const waveCount = cons >= 2 ? 15 : 12;
  const waveDur = cons >= 2 ? 18 : 15;
  const avgSwords = cons >= 6 ? 3.33 : 2.5;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "画雨籠山 (2段斬り + 水粒子5)",
      kind: "skill",
      duration: 1.12,
      cooldown: 21,
      cdGroup: "skill",
      particles: [{ offset: 0.5, element: "hydro", count: 5 }],
      hits: [
        { offset: 0.25, label: "スキル1段", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 3.57, gauge: 1, icdGroup: "none" },
        { offset: 0.6, label: "スキル2段", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 4.06, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `裁雨留虹 (${waveDur}秒 剣雨${waveCount}回×平均${avgSwords}本 + C2水耐性-15% + C4スキル1.5x)`,
      kind: "burst",
      duration: 0.95,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "xq-c2-res",
          label: "行秋C2: 水耐性-15%",
          target: "party",
          startOffset: 0.8,
          duration: waveDur,
          dynamic: ({ sourceSlot }) =>
            sourceSlot.constellation >= 2 ? { resShred: { hydro: 15 } } : {},
        },
        ...(cons >= 4
          ? [
              {
                id: "xq-c4-skill",
                label: "行秋C4: 爆発中スキルダメ1.5倍",
                target: "self" as const,
                startOffset: 0.5,
                duration: waveDur,
                stats: { independentMult: { skill: 1.5 } },
              },
            ]
          : []),
      ],
      hits: [],
      offFields: [
        {
          id: "xq-rainswords",
          label: "剣雨追撃",
          startOffset: 1.2,
          interval: 1.05,
          count: waveCount,
          requiresNormalAttack: true,
          hit: {
            label: `剣雨 (×${avgSwords}本平均)`,
            category: "burst",
            element: "hydro",
            scaleStat: "atk",
            multiplier: 1.153 * avgSwords,
            gauge: 1,
            icdGroup: "xq-burst",
          },
        },
      ],
    },
  ];
}

export const xingqiu: CharacterDef = {
  id: "xingqiu",
  name: "行秋",
  enName: "Xingqiu",
  element: "hydro",
  weaponType: "sword",
  rarity: 4,
  icon: "assets/characters/xingqiu.webp",
  energyCost: 80,
  base: { hp: 10222.42, atk: 201.78, def: 757.6, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniussword",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "hydroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 6 ? 15 : 0),
  passive: () => ({ dmgBonus: { hydro: 20 } }),
  combos: buildXingqiuCombos(0),
  getCombos: buildXingqiuCombos,
};
