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
      duration: 0.517,
      cooldown: 16,
      cdGroup: "skill",
      particles: [{ offset: 0.15, element: "pyro", count: 5 }],
      buffs: [
        {
          id: "nicole-atk-buff-party",
          label: "ニコ E(虚己の恵み: 攻撃力最大+600 / C2+300 / C6全員聖祝+300＆防御無視40%)",
          target: "party",
          startOffset: 0.2,
          duration: 20,
          dynamic: ({ sourceStats, sourceSlot, targetSlot }) => {
            const baseAtk = Math.min(600, sourceStats.atk * 0.15);
            const c2Atk = sourceSlot.constellation >= 2 ? 300 : 0;
            // A4: ニコ自身は聖祝の導き(+300)を獲得 / C6: 全員が聖祝の導き(+300＆防御無視40%)を獲得
            const isSelf = targetSlot.charId === "nicole";
            const isC6 = sourceSlot.constellation >= 6;
            const guideAtk = isC6 || isSelf ? 300 : 0;
            return {
              atkFlat: baseAtk + c2Atk + guideAtk,
              ...(sourceSlot.constellation >= 2 && (isC6 || isSelf)
                ? { resShred: { all: 25 } }
                : {}),
              ...(isC6 ? { defShred: 40 } : {}),
            };
          },
        },
        {
          id: "nicole-atk-buff-active",
          label: "ニコ A1(聖祝の導き: 出場キャラ攻撃力+300 / C2耐性-25%)",
          target: "active",
          startOffset: 0.2,
          duration: 20,
          dynamic: ({ sourceSlot, targetSlot }) => {
            // ニコ本人およびC6時は party バフ側で適用済みのため二重加算を防止
            if (targetSlot.charId === "nicole" || sourceSlot.constellation >= 6) {
              return {};
            }
            return {
              atkFlat: 300,
              ...(sourceSlot.constellation >= 2 ? { resShred: { all: 25 } } : {}),
            };
          },
        },
      ],
      hits: [
        { offset: 0.15, label: "ニコ E", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 2.4912, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "聖言黙示・天路歴程 (570.2% + ミステリウムの影×4 / 魔導秘儀: ニコ攻撃力300%加算)",
      kind: "burst",
      duration: 1.883,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        { offset: 1.8, label: "ニコ Q初撃", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 5.7024, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "nicole-proj",
          label: "ミステリウムの影",
          startOffset: 2.2,
          interval: 3.0,
          count: 4,
          hit: { label: "ニコ投影", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 1.8, gauge: 0, icdGroup: "none" },
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "寓意 N(x) (通常1〜3段)",
      kind: "normal",
      duration: 0.3,
      hits: [
        { offset: 0.167, label: "通常1段", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.6332, gauge: 1, icdGroup: "nicole-na" },
      ],
      normalSequence: [
        { stepDuration: 0.3, hits: [{ offset: 0.167, label: "通常1段", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.6332, gauge: 1, icdGroup: "nicole-na" }] },
        { stepDuration: 0.367, hits: [{ offset: 0.133, label: "通常2段", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.5334, gauge: 1, icdGroup: "nicole-na" }] },
        { stepDuration: 0.867, hits: [{ offset: 0.633, label: "通常3段", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8314, gauge: 1, icdGroup: "nicole-na" }] },
      ],
    },
    {
      id: "ca",
      shortLabel: "C",
      name: "重撃 (202.2% 炎)",
      kind: "charged",
      duration: 1.1,
      hits: [
        { offset: 1.1, label: "重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.0218, gauge: 1, icdGroup: "none" },
      ],
    },
  ],
};
