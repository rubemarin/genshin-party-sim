import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { hasShogogi, isKeidouCharId } from "../../weapons/utils";

/**
 * 閑雲(new) (Xianyun - v7.3.51 啓導・洞陰 強化版) ★5 風 / 法器
 * gi.nanoka.cc v7.3.51 + KQMsim 仕様準拠:
 * - E (朝翔の鶴雲・天梯昇り): 14F, CD12s(C1:2チャージ), 44.64% 風 / 直後のPが「閑雲衝撃波」(208.8/266.4/607.7% + 風粒子5)へ自動切替
 * - Q (夕集の竹星): 99F, CD18s, 70族, 194.4% + 竹星追撃70.6% (継続16s / 小合儀20s)
 * - A1 (白羽高くして祥風を追う): 衝撃波命中で「風翎」獲得(20s, 最大4層 / C1は追加+1層)、落下CR+4/6/8/10% & 落下CD+28/32/36/40%
 * - A4 (かの姿、洞府の仙人を彷彿す): 補助仙力8層(C4衝撃波で最大+2層回復)、着地落下攻撃にATK200%(上限9000 / C2:400%上限18000)加算。
 *   0.4s毎に最大2回発動可能、2回発動時は竹星が追加で補助仙力1消費し追加風ダメ(70.6%)を発動
 * - 固有4 (啓導・栖雲):
 *   - 洞陰キャラ
 *   - 小合儀: Q継続時間+4s (計20s)
 *   - 大合儀: 獲得後30s以内、竹星命中で出場キャラの対応元素耐性-40% (4.5s)
 * - C1: E+1チャージ + 衝撃波命中で追加「風翎」+1層
 * - C2: 天梯昇りで閑雲ATK+20%(15s) + A4 400%(上限18000) + 小合儀: 他啓導キャラATK+50%(15s)
 * - C4: 衝撃波命中で竹星の補助仙力+1層回復(最大2層)
 * - C6: 衝撃波CD+15/35/70% & Q後E8回無CT + 小合儀: 衝撃波命中で敵防御力-30%(16s)
 */
function buildXianyunNewCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 5 ? 1.1806 : 1.0;
  const qMult = cons >= 3 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "朝翔の鶴雲・天梯昇り (最大3回跳躍 / 直後のPが自動で「閑雲衝撃波」へ切替)",
      kind: "skill",
      duration: 0.233,
      cancelDuration: { dash: 0.65, jump: 0.683, walk: 0.717 },
      cooldown: cons >= 1 ? 1.0 : 12,
      cdGroup: "skill",
      buffs:
        cons >= 2
          ? [
              {
                id: "xianyun-new-c2-keidou-atk",
                label: "閑雲(new) C2(小合儀): 他の啓導キャラATK+50% (15s)",
                target: "party",
                startOffset: 0.05,
                duration: 15,
                dynamic: ({ sourceSlot, targetSlot, partySlots }) =>
                  sourceSlot.constellation >= 2 &&
                  hasShogogi(partySlots) &&
                  targetSlot.charId !== "xianyun_new" &&
                  isKeidouCharId(targetSlot.charId)
                    ? { atkPct: 50 }
                    : {},
              },
            ]
          : undefined,
      hits: [
        {
          offset: 0.05,
          label: "歩天梯",
          category: "skill",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((0.4464 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "xianyun-e",
        },
      ],
    },
    {
      id: "se_leap",
      hidden: true,
      shortLabel: "歩天梯",
      name: "歩天梯 (連続跳躍・CD非消費)",
      kind: "skill",
      duration: 0.25,
      hits: [
        {
          offset: 0.05,
          label: "歩天梯",
          category: "skill",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((0.4464 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "xianyun-e",
        },
      ],
    },
    {
      id: "sp1",
      hidden: true,
      shortLabel: "閑雲衝撃波(1)",
      name: "閑雲衝撃波 (歩天梯1回: 208.8% + 風粒子5 + 風翎付与)",
      kind: "normal",
      duration: 0.817,
      cancelDuration: { dash: 0.85, jump: 0.933 },
      particles: [{ offset: 0.583, element: "anemo", count: 5 }],
      hits: [
        {
          offset: 0.583,
          label: "閑雲衝撃波(1)",
          category: "plunge",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((2.088 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "sp2",
      hidden: true,
      shortLabel: "閑雲衝撃波(2)",
      name: "閑雲衝撃波 (歩天梯2回: 266.4% + 風粒子5 + 風翎付与)",
      kind: "normal",
      duration: 0.883,
      cancelDuration: { dash: 0.917, jump: 1.033 },
      particles: [{ offset: 0.667, element: "anemo", count: 5 }],
      hits: [
        {
          offset: 0.667,
          label: "閑雲衝撃波(2)",
          category: "plunge",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((2.664 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "sp3",
      hidden: true,
      shortLabel: "閑雲衝撃波(3)",
      name: "閑雲衝撃波 (歩天梯3回: 607.7% + 風粒子5 + 風翎付与)",
      kind: "normal",
      duration: 1.033,
      cancelDuration: { dash: 1.05, jump: 1.133 },
      particles: [{ offset: 0.767, element: "anemo", count: 5 }],
      hits: [
        {
          offset: 0.767,
          label: "閑雲衝撃波(3)",
          category: "plunge",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((6.077 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "夕集の竹星 (A4落下加算0.4s毎最大2回 + 小合儀20s + 大合儀対応耐性-40%)",
      kind: "burst",
      duration: 1.65,
      cancelDuration: { dash: 1.683, jump: 1.717, walk: 1.683 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 1.25,
          label: "夕集の竹星",
          category: "burst",
          element: "anemo",
          scaleStat: "atk",
          multiplier: Number((1.944 * qMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "p",
      shortLabel: "P",
      name: "落下攻撃 (280.6% / E後は自動で「閑雲衝撃波」へ切替)",
      kind: "normal",
      duration: 0.85,
      cancelDuration: { dash: 0.767, walk: 1.117 },
      hits: [
        {
          offset: 0.767,
          label: "高空落下攻撃",
          category: "plunge",
          element: "anemo",
          scaleStat: "atk",
          multiplier: 2.806,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (221.6% 風)",
      kind: "charged",
      duration: 1.033,
      cancelDuration: { dash: 0.933, jump: 0.933 },
      hits: [
        {
          offset: 0.933,
          label: "重撃",
          category: "charged",
          element: "anemo",
          scaleStat: "atk",
          multiplier: 2.216,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜4段)",
      kind: "normal",
      duration: 0.283,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.725, gauge: 1, icdGroup: "xianyun-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.283,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.725, gauge: 1, icdGroup: "xianyun-na" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.233, label: "通常2段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.699, gauge: 1, icdGroup: "xianyun-na" }],
        },
        {
          stepDuration: 0.667,
          hits: [{ offset: 0.567, label: "通常3段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.88, gauge: 1, icdGroup: "xianyun-na" }],
        },
        {
          stepDuration: 1.517,
          hits: [{ offset: 0.633, label: "通常4段", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.169, gauge: 1, icdGroup: "xianyun-na" }],
        },
      ],
    },
  ];
}

export const xianyun_new: CharacterDef = {
  id: "xianyun_new",
  name: "閑雲(new)",
  enName: "Xianyun (New)",
  element: "anemo",
  weaponType: "catalyst",
  rarity: 5,
  icon: "assets/characters/xianyun.png",
  energyCost: 70,
  base: {
    hp: 10409.02,
    atk: 334.85,
    def: 572.57,
    em: 0,
  },
  ascension: {
    atkPct: 28.8,
  },
  defaultWeaponId: "cranesechoingcall",
  defaultArtifactId: "viridescentvenerer",
  defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
  subStatPriority: ["atkPct", "er", "cr", "cd"],
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 2 ? 20 : 0,
    ...(slot.constellation >= 6 ? { categoryCd: { plunge: 70 } } : {}),
  }),
  combos: buildXianyunNewCombos(0),
  getCombos: buildXianyunNewCombos,
};
