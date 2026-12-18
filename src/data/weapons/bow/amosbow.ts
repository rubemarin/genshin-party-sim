import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * アモスの弓 (Amos' Bow) ★5 弓
 * 公式仕様:
 * - 常時: 通常攻撃と重撃のダメージ+12/15/18/21/24%。
 * - さらに通常攻撃・重撃の矢を放った後、0.1秒経過する毎にダメージ+8/10/12/14/16%（最大5層=+40〜80%）。
 *   （本シミュでは甘雨の霜華の矢は着弾遅延により5層、通常の重撃は中距離3層、通常攻撃は近〜中距離1層として評価）
 */
export const amosbow: WeaponDef = {
  id: "amosbow",
  name: "アモスの弓",
  enName: "Amos' Bow",
  category: "bow",
  rarity: 5,
  icon: "assets/weapons/amosbow.png",
  baseAtk: 608,
  subStat: { type: "atkPct", value: 49.62 },
  passiveStats: (r) => ({
    dmgBonus: {
      normal: rScale(r, 12, 24),
      charged: rScale(r, 12, 24),
    },
  }),
  onHit: ({ hit, refinement, arrowFlightSec }) => {
    if (hit.category !== "normal" && hit.category !== "charged") return;
    // 実際のプレイヤー↔敵距離から算出した矢の飛行時間(0.1秒毎に1層、最大5層)
    const stacks = Math.min(5, Math.max(0, Math.floor(arrowFlightSec / 0.1 + 1e-6)));
    if (stacks <= 0) return;
    const perStack = rScale(refinement, 8, 16);
    return {
      bonusStats: {
        dmgBonus: {
          [hit.category]: perStack * stacks,
        },
      },
    };
  },
  description:
    "★5 基礎攻撃力608 / サブ:攻撃力49.6%。通常・重撃ダメ+12〜24%。さらに矢の飛行時間0.1秒毎に通常・重撃ダメ+8〜16%（最大5層）。",
};
