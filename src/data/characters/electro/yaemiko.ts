import type { CharacterDef } from "../../../types/sim";

export const yaemiko: CharacterDef = {
  id: "yaemiko",
  name: "八重神子",
  enName: "Yae Miko",
  element: "electro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/yaemiko.webp",
  energyCost: 90,
  base: { hp: 10372.29, atk: 339.63, def: 568.73, em: 0 },
  ascension: { cr: 19.2 },
  defaultWeaponId: "kagurasverity",
  defaultArtifactId: "goldentroupe",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cd" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  constellationEnergy: (cons) => (cons >= 1 ? 24 : 0),
  getCombos: (cons) => {
    if (cons < 2) return yaemiko.combos;
    // C2: 殺生櫻の位階上限+1 (Lv3: 170.64% -> Lv4: 213.30%)
    return yaemiko.combos.map((cb) =>
      cb.id === "3e" && cb.offFields
        ? {
            ...cb,
            offFields: cb.offFields.map((of) => ({
              ...of,
              hit: { ...of.hit, label: "殺生櫻 Lv4 (C2)", multiplier: 2.133 },
            })),
          }
        : cb,
    );
  },
  passive: ({ stats, slot }) => {
      // A4: 熟知1につき殺生櫻ダメ+0.15% (C4雷ダメ+20%は3Eのチームバフ側で適用し二重加算を防止)
      const skillBonus = Number((stats.em * 0.15).toFixed(2));
      const c6DefShred = slot.constellation >= 6 ? 60 : 0;
      return {
        dmgBonus: { skill: skillBonus },
        defShred: c6DefShred,
      };
    },
  combos: [
    {
        id: "3e",
        shortLabel: "3E",
        name: "殺生櫻 ×3 設置 (14秒間 継続雷追撃)",
        kind: "skill",
        duration: 1.57,
        cooldown: 9,
        cdGroup: "skill",
        particles: [
          { offset: 1.6, element: "electro", count: 1 },
          { offset: 4.5, element: "electro", count: 1 },
          { offset: 7.5, element: "electro", count: 1 },
          { offset: 10.5, element: "electro", count: 1 },
          { offset: 13.5, element: "electro", count: 1 },
        ],
        buffs: [
          {
            id: "yae-c4-electro",
            label: "八重神子 チームバフ (C4雷ダメ+20%)",
            target: "party",
            startOffset: 0.4,
            duration: 14,
            dynamic: ({ sourceSlot }) => ({
              dmgBonus: sourceSlot.constellation >= 4 ? { electro: 20 } : {},
            }),
          },
        ],
        hits: [],
        offFields: [
          {
            id: "yae-totems",
            label: "殺生櫻",
            startOffset: 1.2,
            interval: 0.95,
            count: 15,
            hit: {
              label: "殺生櫻 Lv3",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 1.7064,
              gauge: 1,
              icdGroup: "yae-skill",
            },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "大密法・天狐顕現 (初撃 + 天狐雷霆×3)",
        kind: "burst",
        duration: 1.85,
        cooldown: 22,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          {
            offset: 1.0,
            label: "爆発初撃",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 4.68,
            gauge: 1,
            icdGroup: "none",
          },
          {
            offset: 1.35,
            label: "天狐雷霆",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 6.009,
            gauge: 1,
            icdGroup: "none",
            hits: 3,
            hitInterval: 0.35,
          },
        ],
      },
  ],
};
