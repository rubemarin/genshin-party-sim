import type { CharacterDef } from "../../../types/sim";

/**
 * ニコ (Nicole) ★5 炎 / 法器
 * 公式仕様 (kqmsim nicole/asc.go, cons.go, skill.go, burst.go):
 * - E: 炎粒子5生成、20秒間チーム全員に攻撃力加算(最大600: ATK×15%) + シールド
 * - A1: 対象キャラにさらに攻撃力+300（魔導キャラは即適用、非魔導は3秒後適用）
 * - C2: チーム全員にさらに攻撃力+300、A1対象キャラの元素耐性-25%
 * - C4: A1対象キャラの攻撃(8回)に +70% NicoleATK の実数加算
 * - C6: A1対象キャラに防御無視40%
 */
export const nicole: CharacterDef = {
  id: "nicole",
  name: "ニコ",
  enName: "Nicole",
  element: "pyro",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/nicole.webp",
  energyCost: 60,
  base: {
    hp: 10409.02,
    atk: 342.03,
    def: 562.58,
    em: 0,
  },
  ascension: {
    atkPct: 28.8,
  },
  defaultWeaponId: "angelosheptades",
  defaultArtifactId: "celestialgift",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "元素スキル (チーム攻撃力最大+900 & シールド & 炎粒子5)",
      kind: "skill",
      duration: 0.55,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.35, element: "pyro", count: 5 }],
      buffs: [
        {
          id: "nicole-atk-buff",
          label: "ニコ E+A1(攻撃力最大+900) / C2(ATK+300&耐性-25%) / C4 / C6",
          target: "party",
          startOffset: 0.2,
          duration: 20,
          dynamic: ({ sourceStats, sourceSlot }) => {
            const baseAtk = Math.min(600, sourceStats.atk * 0.15) + 300;
            const c2Atk = sourceSlot.constellation >= 2 ? 300 : 0;
            const c2Shred = sourceSlot.constellation >= 2 ? { all: 25 } : {};
            const c4Flat = sourceSlot.constellation >= 4 ? { all: sourceStats.atk * 0.7 } : undefined;
            const c6Def = sourceSlot.constellation >= 6 ? 40 : 0;
            return {
              atkFlat: baseAtk + c2Atk,
              resShred: c2Shred,
              ...(c4Flat ? { flatDmg: c4Flat } : {}),
              ...(c6Def > 0 ? { defShred: c6Def } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 0.25, label: "ニコ E", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.4912, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "元素爆発 (570.2% + 魔導投影追撃4発)",
      kind: "burst",
      duration: 1.88,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 0.9, label: "ニコ Q初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 5.7024, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "nicole-proj",
          label: "ニコ投影追撃",
          startOffset: 2.2,
          interval: 3.0,
          count: 4,
          hit: { label: "ニコ投影", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.8, gauge: 0, icdGroup: "none" },
        },
      ],
    },
  ],
};
