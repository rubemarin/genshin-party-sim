import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ファルザン (Faruzan) ★4 風 / 弓
 * 公式仕様 (kqmsim faruzan):
 * - Q (搏風秘道): 風耐性-30% + 風ダメ+32.4% + A4基礎ATK×32%実数加算
 * - C2: 爆発継続+6s (12s→18s)
 * - C6: 風元素キャラの会心ダメ+40%、3s毎にサイクロン追撃＆風粒子2生成
 */
function buildFaruzanCombos(cons: number): ComboActionDef[] {
  const qDur = cons >= 2 ? 18 : 12;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "非想風天 (風粒子2)",
      kind: "skill",
      duration: 0.55,
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 2 }],
      hits: [
        { offset: 0.35, label: "非想風天", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.6784, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `搏風秘道 (風耐性-30% + 風ダメ+32.4% ${qDur}s + C6風会心ダメ+40% & サイクロン)`,
      kind: "burst",
      duration: 1.45,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      particles:
        cons >= 6
          ? [
              { offset: 3.0, element: "anemo", count: 2 },
              { offset: 8.5, element: "anemo", count: 2 },
              { offset: 14.0, element: "anemo", count: 2 },
            ]
          : undefined,
      buffs: [
        {
          id: "faruzan-q-buff",
          label: "ファルザンQ (風耐性-30% & 風ダメ+32.4% & C6風会心ダメ+40%)",
          target: "party",
          startOffset: 0.5,
          duration: qDur,
          dynamic: ({ sourceSlot, sourceStats, targetSlot, partySlots, partyElements }) => {
            const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
            const isAnemo = tIdx >= 0 && partyElements?.[tIdx] === "anemo";
            return {
              resShred: { anemo: 30 },
              dmgBonus: { anemo: 32.4 },
              ...(sourceSlot.constellation >= 6 && isAnemo ? { cd: 40 } : {}),
              flatDmg: { anemo: sourceStats.baseAtk * 0.32 },
            };
          },
        },
      ],
      hits: [
        { offset: 0.8, label: "搏風秘道", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 6.7968, gauge: 2, icdGroup: "none" },
      ],
      offFields:
        cons >= 6
          ? [
              {
                id: "faruzan-c6-cyclone",
                label: "C6 サイクロン",
                startOffset: 3.0,
                interval: 3.0,
                count: 5,
                hit: { label: "サイクロン (C6)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.944, gauge: 1, icdGroup: "none" },
              },
            ]
          : undefined,
    },
  ];
}

export const faruzan: CharacterDef = {
  id: "faruzan",
  name: "ファルザン",
  enName: "Faruzan",
  element: "anemo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/faruzan.webp",
  energyCost: 80,
  base: { hp: 9569.93, atk: 196.47, def: 627.92, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "tenacityofthemillelith",
  defaultMains: { sands: "er", goblet: "anemoDmg", circlet: "cr" },
  subStatPriority: ["er", "cr", "cd", "atkPct"],
  combos: buildFaruzanCombos(0),
  getCombos: buildFaruzanCombos,
};
