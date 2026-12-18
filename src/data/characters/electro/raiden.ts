import type { CharacterDef } from "../../../types/sim";

export const raiden: CharacterDef = {
  id: "raiden",
  name: "雷電将軍",
  enName: "Raiden Shogun",
  element: "electro",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/raiden.png",
  energyCost: 90,
  base: { hp: 12907.19, atk: 337.24, def: 789.31, em: 0 },
  ascension: { er: 32 },
  defaultWeaponId: "engulfinglightning",
  defaultArtifactId: "emblemofseveredfate",
  defaultMains: { sands: "er", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  passive: ({ stats, slot }) => {
      // A4: ER100%超過分1%ごとに雷ダメ+0.4%
      const electroDmg = Math.max(0, stats.er - 100) * 0.4;
      const defShred = slot.constellation >= 2 ? 60 : 0;
      return {
        dmgBonus: { electro: Number(electroDmg.toFixed(1)) },
        defShred,
      };
    },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "神変・悪曜開眼 (チーム爆発ダメバフ + 協同雷追撃)",
        kind: "skill",
        duration: 0.65,
        cooldown: 10,
        cdGroup: "skill",
        buffs: [
          {
            id: "raiden-e-buff",
            label: "雷電E: チーム爆発ダメ+21%",
            target: "party",
            startOffset: 0.2,
            duration: 25,
            stats: { dmgBonus: { burst: 21 } },
          },
        ],
        hits: [
          { offset: 0.35, label: "スキル初撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.11, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "raiden-eye",
            label: "悪曜の眼",
            startOffset: 1.5,
            interval: 1.1,
            count: 14,
            particlePerTick: { element: "electro", count: 1, chance: 0.5 },
            hit: {
              label: "悪曜の眼 協同",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 0.756,
              gauge: 1,
              icdGroup: "raiden-e",
            },
          },
        ],
      },
    {
        id: "q_combo",
        shortLabel: "Q+3N3C",
        name: "夢想の一太刀 + 夢想の一心連撃 (全体エネルギー+25)",
        kind: "burst",
        duration: 9.5,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "raiden-c4-atk",
            label: "雷電C4: 爆発終了後チーム攻撃力+30%",
            target: "party",
            startOffset: 7.5,
            duration: 10,
            dynamic: ({ sourceSlot, targetSlot }) =>
              sourceSlot.constellation >= 4 && sourceSlot.charId !== targetSlot.charId
                ? { atkPct: 30 }
                : {},
          },
        ],
        flatEnergy: [
          { offset: 2.2, amount: 5, target: "party" },
          { offset: 3.3, amount: 5, target: "party" },
          { offset: 4.4, amount: 5, target: "party" },
          { offset: 5.5, amount: 5, target: "party" },
          { offset: 6.6, amount: 5, target: "party" },
        ],
        hits: [
          {
            offset: 1.5,
            label: "夢想の一太刀",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 7.21,
            gauge: 2,
            icdGroup: "none",
          },
          {
            offset: 2.1,
            label: "夢想の一心 連撃",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 0.694,
            gauge: 1,
            hits: 12,
            hitInterval: 0.42,
          },
        ],
      },
  ],
};
