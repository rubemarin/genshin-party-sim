import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * ファルザン (Faruzan) ★4 風 / 弓
 * 公式仕様 (kqmsim faruzan, Lv10):
 * - E (非想風天): 33F(0.55s) / D28F / J27F, CD6s (267.84%, 風粒子2)
 * - Q (搏風秘道): 60F(1.00s), CD20s (679.68% + 風耐性-30% + 風ダメ+32.4% + A4基礎ATK32%加算 + C2延長18s + C6風会心ダメ+40%＆サイクロン)
 * - C (颶風矢): 60F(1.00s), 223.2% + サイクロン194.4% + 風粒子2
 * - N1〜N4: 26/21/39/86F
 */
function buildFaruzanCombos(cons: number): ComboActionDef[] {
  const qDur = cons >= 2 ? 18 : 12;
  return [
    {
      id: "e",
      shortLabel: "E",
      name: "非想風天 (267.8% + 風粒子2)",
      kind: "skill",
      duration: 0.55,
      cancelDuration: { dash: 0.47, jump: 0.45 },
      cooldown: 6,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 2 }],
      hits: [
        { offset: 0.23, label: "非想風天", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.6784, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: `搏風秘道 (風耐性-30% + 風ダメ+32.4% ${qDur}s + C6風会心ダメ+40% & サイクロン)`,
      kind: "burst",
      duration: 1.0,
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
        { offset: 0.9, label: "搏風秘道", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 6.7968, gauge: 2, icdGroup: "none" },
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
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・颶風矢 (223.2% + サイクロン194.4% + 風粒子2)",
      kind: "charged",
      duration: 1.0,
      cancelDuration: { dash: 0.82, jump: 0.82 },
      particles: [{ offset: 1.1, element: "anemo", count: 2 }],
      hits: [
        { offset: 0.82, label: "颶風矢", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
        { offset: 1.35, label: "サイクロン", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.944, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.43,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.23, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8842, gauge: 0, icdGroup: "faruzan-n" }],
        },
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.17, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8339, gauge: 0, icdGroup: "faruzan-n" }],
        },
        {
          stepDuration: 0.65,
          hits: [{ offset: 0.4, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.0509, gauge: 0, icdGroup: "faruzan-n" }],
        },
        {
          stepDuration: 1.43,
          hits: [{ offset: 0.48, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.396, gauge: 0, icdGroup: "faruzan-n" }],
        },
      ],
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
