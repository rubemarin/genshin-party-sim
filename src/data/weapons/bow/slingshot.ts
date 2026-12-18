import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 弾弓 (Slingshot) ★3 弓
 * 公式仕様:
 * - 通常攻撃または重撃の矢が発射後0.3秒以内に敵に命中した場合、ダメージ+36/42/48/54/60%。
 *   （近〜中距離での射撃を前提に通常・重撃へ適用。タルタリヤ近接やチャスカ夜魂弾など矢を発射しない攻撃には非適用）
 * - 元素スキル・元素爆発には乗らない。
 */
export const slingshot: WeaponDef = {
  id: "slingshot",
  name: "弾弓",
  enName: "Slingshot",
  category: "bow",
  rarity: 3,
  icon: "assets/weapons/slingshot.webp",
  baseAtk: 354,
  subStat: { type: "cr", value: 31.24 },
  onHit: ({ char, hit, refinement, arrowFlightSec }) => {
    if (hit.category !== "normal" && hit.category !== "charged") return;
    if (char.id === "tartaglia" || char.id === "chasca") return;
    // 発射後0.3秒以内の命中で+36〜60%、0.3秒超過時は公式仕様通り-10%
    const bonus = arrowFlightSec <= 0.3 + 1e-6 ? rScale(refinement, 36, 60) : -10;
    return {
      bonusStats: {
        dmgBonus: {
          [hit.category]: bonus,
        },
      },
    };
  },
  description:
    "★3 基礎攻撃力354 / サブ:会心率31.2%。通常・重撃の矢が0.3秒以内に命中時、そのダメージ+36〜60%（スキル・爆発には非適用）。",
};
