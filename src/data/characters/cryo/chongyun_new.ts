import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 重雲(new) (Chongyun - v7.3.51 啓導・顕陽 強化版) ★4 氷 / 両手剣
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - E (霊刃・重華積霜): 49F, CD15s (309.7% + A4落剣309.7%＆氷耐性-10% + 氷粒子4)
 * - Q (霊刃・雲開星落): 79F, CD12s, 40族 (256.3%×3 / C6:×4 & 与ダメ+15%)
 * - 固有4 (啓導・越衡):
 *   - 顕陽キャラ
 *   - 小合儀: E領域中(10s)に通常・重撃命中で3秒毎に霊刃連携(E氷爆40%相当・スキル扱い)を追加発動
 *   - 大合儀: E領域中、重雲の元素スキルダメージ+100%
 * - C6: 爆発+15% & 霊刃+1本 + 小合儀: E/Q発動時に重雲の会心ダメージ+60% (12s)
 */
function buildChongyunNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;
  const bladeCount = cons >= 6 ? 4 : 3;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "霊刃・重華積霜 (309.7% + A4落剣309.7%＆氷耐性-10% + 大合儀E+100% + 氷粒子4)",
      kind: "skill",
      duration: 0.82,
      cancelDuration: { dash: 0.58, jump: 0.58 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.6, element: "cryo", count: 4 }],
      buffs: [
        {
          id: "chongyun-new-a4-shred",
          label: "重雲(new) A4: 敵氷耐性-10%",
          target: "party",
          startOffset: 10.5,
          duration: 8,
          stats: { resShred: { cryo: 10 } },
        },
      ],
      hits: [
        {
          offset: 0.6,
          label: "重華積霜",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((3.0967 * eMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
        {
          offset: 10.7,
          label: "A4 追氷剣訣",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((3.0967 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `霊刃・雲開星落 (256.3%×${bladeCount}${cons >= 6 ? " + C6小合儀CD+60%" : ""})`,
      kind: "burst",
      duration: 1.32,
      cancelDuration: { dash: 1.07, jump: 1.1 },
      cooldown: 12,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 0.83,
          label: "雲開星落",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((2.5632 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
          hits: bladeCount,
          hitInterval: 0.14,
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数 / 氷付与 + 小合儀3s毎霊刃連携)",
      kind: "normal",
      duration: 0.5,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.43, label: "氷通常1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.384, gauge: 1, icdGroup: "chongyun-n" }],
        },
        {
          stepDuration: 0.6,
          hits: [{ offset: 0.4, label: "氷通常2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.248, gauge: 1, icdGroup: "chongyun-n" }],
        },
        {
          stepDuration: 0.95,
          hits: [{ offset: 0.68, label: "氷通常3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.588, gauge: 1, icdGroup: "chongyun-n" }],
        },
        {
          stepDuration: 1.68,
          hits: [
            { offset: 0.88, label: "氷通常4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.001, gauge: 1, icdGroup: "chongyun-n" },
            ...(cons >= 1
              ? [
                  {
                    offset: 0.95,
                    label: "C1 氷の刃×3",
                    category: "normal" as const,
                    element: "cryo" as const,
                    scaleStat: "atk" as const,
                    multiplier: 0.5,
                    gauge: 1,
                    icdGroup: "chongyun-c1",
                    hits: 3,
                    hitInterval: 0.05,
                  },
                ]
              : []),
          ],
        },
      ],
    },
  ];
}

export const chongyun_new: CharacterDef = {
  id: "chongyun_new",
  name: "重雲(new)",
  enName: "Chongyun (New)",
  element: "cryo",
  weaponType: "claymore",
  rarity: 4,
  icon: "assets/characters/chongyun.webp",
  energyCost: 40,
  base: { hp: 10983.66, atk: 223.02, def: 648.4, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "serpentspine",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "atkPct", goblet: "cryoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ slot }) => ({
    ...(slot.constellation >= 6 ? { dmgBonus: { burst: 15 } } : {}),
  }),
  constellationEnergy: (cons) => (cons >= 4 ? 4 : 0),
  combos: buildChongyunNewCombos(0),
  getCombos: buildChongyunNewCombos,
};
