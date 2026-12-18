import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 虹蛇の雨弦 (Rainbow Serpent's Rain Bow) ★4 弓
 * 公式仕様 (kqmsim rainbowserpentsrainbow.go):
 * - 装備者が待機中（オフフィールド）の時、装備者の攻撃が敵に命中すると、
 *   装備者の攻撃力+28/35/42/49/56%、継続時間8秒。
 *   （出場中の攻撃のみでは発動しない）
 */
export const rainbowserpentsrainbow: WeaponDef = {
  id: "rainbowserpentsrainbow",
  name: "虹蛇の雨弦",
  enName: "Rainbow Serpent's Rain Bow",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/rainbowserpentsrainbow.png",
  baseAtk: 510,
  subStat: { type: "er", value: 45.94 },
  onHit: ({ time, isOnField, refinement, addDynamicBuff }) => {
    if (isOnField) return;
    const atkPct = rScale(refinement, 28, 56);
    addDynamicBuff({
      id: "rainbowserpent-offfield",
      label: `虹蛇の雨弦 待機命中(攻撃力+${atkPct.toFixed(0)}%)`,
      target: "self",
      start: time,
      duration: 8,
      stats: { atkPct },
    });
  },
  description:
    "★4 基礎攻撃力510 / サブ:元チャ45.9%。装備者が待機中に攻撃が敵に命中すると、8秒間攻撃力+28〜56%。",
};
