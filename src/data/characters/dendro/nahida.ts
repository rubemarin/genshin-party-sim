import type { CharacterDef } from "../../../types/sim";

export const nahida: CharacterDef = {
  id: "nahida",
  name: "ナヒーダ",
  enName: "Nahida",
  element: "dendro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/nahida.webp",
  energyCost: 50,
  base: { hp: 10360.04, atk: 298.97, def: 630.21, em: 0 },
  ascension: { em: 115.2 },
  defaultWeaponId: "athousandfloatingdreams",
  defaultArtifactId: "deepwoodmemories",
  defaultMains: { sands: "em", goblet: "dendroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "em", "atkPct"],
  passive: ({ stats }) => {
    // A4: 熟知200超過分、1につき滅浄三業(スキル)ダメ+0.1%(最大80%)・会心率+0.03%(最大24%)
    const over = Math.max(0, stats.em - 200);
    const dmg = Math.min(80, over * 0.1);
    const cr = Math.min(24, over * 0.03);
    return {
      dmgBonus: { skill: dmg },
      categoryCr: { skill: cr },
    };
  },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "所聞遍計 (蘊種印 + 滅浄三業 2.5秒毎追撃)",
        kind: "skill",
        duration: 0.75,
        cooldown: 6,
        cdGroup: "skill",
        particles: [
          { offset: 2.5, element: "dendro", count: 3 },
          { offset: 9.5, element: "dendro", count: 3 },
          { offset: 16.5, element: "dendro", count: 3 },
        ],
        buffs: [
          {
            id: "nahida-seed",
            label: "ナヒーダ 蘊種印 (反応トリガー 2.5s ICD 滅浄三業 1.5U草 / C2防御-30%)",
            target: "party",
            startOffset: 0.35,
            duration: 25,
            dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { defShred: 30 } : {}),
          },
        ],
        hits: [
          {
            offset: 0.35,
            label: "スキル長押し",
            category: "skill",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 2.347,
            gauge: 1,
            icdGroup: "none",
          },
        ],
        offFields: [],
      },
    {
        id: "e_ca",
        shortLabel: "E CA",
        name: "所聞遍計 + 重撃 (蘊種印25s + 反応トリガー滅浄三業 + 重撃草付着)",
        kind: "skill",
        duration: 1.25,
        cooldown: 6,
        cdGroup: "skill",
        particles: [
          { offset: 2.5, element: "dendro", count: 3 },
          { offset: 9.5, element: "dendro", count: 3 },
          { offset: 16.5, element: "dendro", count: 3 },
        ],
        buffs: [
          {
            id: "nahida-seed",
            label: "ナヒーダ 蘊種印 (反応トリガー 2.5s ICD 滅浄三業 1.5U草 / C2防御-30%)",
            target: "party",
            startOffset: 0.35,
            duration: 25,
            dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 2 ? { defShred: 30 } : {}),
          },
        ],
        hits: [
          {
            offset: 0.35,
            label: "スキル長押し",
            category: "skill",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 2.347,
            gauge: 1,
            icdGroup: "none",
          },
          {
            offset: 1.0,
            label: "重撃",
            category: "charged",
            element: "dendro",
            scaleStat: "atk",
            multiplier: 2.376,
            gauge: 1,
            icdGroup: "none",
          },
        ],
        offFields: [],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "心景幻成 (出場キャラ熟知最大+250)",
        kind: "burst",
        duration: 1.85,
        cooldown: 13.5,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "nahida-q-em",
            label: "ナヒーダQ: 熟知バフ (+250)",
            target: "party",
            startOffset: 0.8,
            duration: 18,
            dynamic: ({ sourceStats }) => ({
              em: Math.min(250, Math.round(sourceStats.em * 0.25)),
            }),
          },
        ],
        hits: [],
      },
    {
        id: "n3c",
        shortLabel: "N3C",
        name: "通常3段 + 重撃 (草付着)",
        kind: "normal",
        duration: 2.1,
        hits: [
          { offset: 0.3, label: "通常1", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.725, gauge: 1 },
          { offset: 0.75, label: "通常2", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.666, gauge: 1 },
          { offset: 1.2, label: "通常3", category: "normal", element: "dendro", scaleStat: "atk", multiplier: 0.826, gauge: 1 },
          { offset: 1.8, label: "重撃", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 2.376, gauge: 1, icdGroup: "none" },
        ],
      },
  ],
};
