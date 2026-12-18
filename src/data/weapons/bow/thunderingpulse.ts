import type { WeaponDef } from "../../../types/sim";
import { isInWindows, isSkillAction, pushWindow, rScale } from "../utils";

/**
 * 飛雷の鳴弦 (Thundering Pulse) ★5 弓
 * 公式仕様 (kqmsim thunderingpulse.go):
 * - 常時: 攻撃力+20/25/30/35/40%。
 * - 独立した3条件で「飛雷の巴紋」を最大3層獲得:
 *   ① 通常攻撃でダメージを与えた時（5秒間）
 *   ② 元素スキル発動時（10秒間）
 *   ③ キャラクターの元素エネルギーが100%未満の時（エネルギーが満タンになると消失）
 * - 1/2/3層時、通常攻撃ダメージ+12/24/40%（R1）〜 +24/48/80%（R5）。
 */
export const thunderingpulse: WeaponDef = {
  id: "thunderingpulse",
  name: "飛雷の鳴弦",
  enName: "Thundering Pulse",
  category: "bow",
  rarity: 5,
  icon: "assets/weapons/thunderingpulse.png",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  passiveStats: (r) => ({
    atkPct: rScale(r, 20, 40),
  }),
  onAction: ({ time, combo, state }) => {
    if (isSkillAction(combo)) {
      pushWindow(state.data, "skillWindows", time, 10);
    }
  },
  onHit: ({ time, hit, isEnergyBelowMax, refinement, state }) => {
    // ① 通常攻撃命中時、このヒットから5秒間の巴紋を獲得
    if (hit.category === "normal") {
      state.data.normalEnd = time + 5;
    }

    const normalEnd = (state.data.normalEnd as number | undefined) ?? -1;
    let stacks = 0;
    if (time <= normalEnd) stacks++;
    if (isInWindows(state.data, "skillWindows", time)) stacks++;
    if (isEnergyBelowMax) stacks++;

    if (stacks <= 0) return;

    let normalBonus = 0;
    if (stacks === 1) normalBonus = rScale(refinement, 12, 24);
    else if (stacks === 2) normalBonus = rScale(refinement, 24, 48);
    else normalBonus = rScale(refinement, 40, 80);

    return {
      bonusStats: {
        dmgBonus: { normal: normalBonus },
      },
    };
  },
  description:
    "★5 基礎攻撃力608 / サブ:会心ダメ66.2%。攻撃力+20〜40%。①通常命中(5秒)②スキル発動(10秒)③エネルギー100%未満の3条件で巴紋1/2/3層: 通常攻撃ダメ+12/24/40%（R1）〜+24/48/80%（R5）。",
};
