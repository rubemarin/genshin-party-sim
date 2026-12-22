import type { CharacterDef } from "../../../types/sim";

/**
 * スクロース (Sucrose) ★4 風 / 法器
 * 公式仕様 (kqmsim sucrose, Lv10):
 * - E (風霊作成・陸参零捌): 56F(0.93s) / D・J11F, C1 2チャージ (380.16%, 風粒子4 + A1/A4熟知配布)
 * - Q (禁・風霊作成): 47F(0.78s), CD20s (266.4%×4 + C6元素ダメ+20% + 熟知配布)
 * - C (重撃): 54F(0.90s), 216.29%
 * - N1〜N4: 17/26/33/51F
 */
export const sucrose: CharacterDef = {
  id: "sucrose",
  name: "スクロース",
  enName: "Sucrose",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/sucrose.png",
  energyCost: 80,
  base: { hp: 9243.68, atk: 169.92, def: 703, em: 0 },
  ascension: { anemoDmg: 24 },
  defaultWeaponId: "wanderingevenstar",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "em", goblet: "em", circlet: "em" },
  subStatPriority: ["em", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "風霊作成・陸参零捌 (C1 2チャージ + 翠緑拡散 + チーム熟知+50+20%EM)",
      kind: "skill",
      duration: 0.93,
      cancelDuration: { dash: 0.18, jump: 0.18 },
      cooldown: 7.5,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "anemo", count: 4 }],
      buffs: [
        {
          id: "sucrose-em-share",
          label: "スクロースA1+A4: チーム熟知配布 (+50 + 20%EM)",
          target: "party",
          startOffset: 0.25,
          duration: 10,
          dynamic: ({ sourceStats, sourceSlot, targetSlot }) =>
            sourceSlot.charId === targetSlot.charId
              ? {}
              : { em: 50 + Math.round(sourceStats.em * 0.2) },
        },
      ],
      hits: [
        { offset: 0.35, label: "風霊作成", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.8016, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "禁・風霊作成・七五同構弐型 (266.4%×4 + C6元素ダメ+20% + 熟知配布)",
      kind: "burst",
      duration: 0.78,
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "sucrose-em-share",
          label: "スクロースA1+A4: チーム熟知配布 (+50 + 20%EM) & C6元素ダメ+20%",
          target: "party",
          startOffset: 0.45,
          duration: 10,
          dynamic: ({ sourceStats, sourceSlot, targetSlot, partyElements }) => {
            const isSelf = sourceSlot.charId === targetSlot.charId;
            const els = partyElements ?? [];
            const c6Dmg: Record<string, number> = {};
            if (sourceSlot.constellation >= 6) {
              for (const el of ["pyro", "hydro", "electro", "cryo"] as const) {
                if (els.includes(el)) c6Dmg[el] = 20;
              }
            }
            return {
              ...(!isSelf ? { em: 50 + Math.round(sourceStats.em * 0.2) } : {}),
              ...(Object.keys(c6Dmg).length > 0 ? { dmgBonus: c6Dmg } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 0.75, label: "風霊・初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.664, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "sucrose-q-dot",
          label: "風霊継続拡散",
          startOffset: 2.5,
          interval: 2.0,
          count: 3,
          hit: { label: "風霊追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.664, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (216.3%)",
      kind: "charged",
      duration: 0.9,
      hits: [
        { offset: 0.9, label: "重撃", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 2.1629, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.28,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.28,
          hits: [{ offset: 0.28, label: "通常1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6024, gauge: 1, icdGroup: "sucrose-n" }],
        },
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.3, label: "通常2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.5511, gauge: 1, icdGroup: "sucrose-n" }],
        },
        {
          stepDuration: 0.55,
          hits: [{ offset: 0.47, label: "通常3", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.6921, gauge: 1, icdGroup: "sucrose-n" }],
        },
        {
          stepDuration: 0.85,
          hits: [{ offset: 0.47, label: "通常4", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8625, gauge: 1, icdGroup: "sucrose-n" }],
        },
      ],
    },
  ],
};
