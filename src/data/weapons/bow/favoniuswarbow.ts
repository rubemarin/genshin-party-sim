import type { WeaponDef } from "../../../types/sim";

/**
 * 西風猟弓 (Favonius Warbow) ★4 弓
 * 公式仕様:
 * - 会心攻撃をした時、60/70/80/90/100%の確率で少量の元素粒子を生成し、元素エネルギーを6回復する（12/10.5/9/7.5/6秒毎に1回）。
 */
export const favoniuswarbow: WeaponDef = {
  id: "favoniuswarbow",
  name: "西風猟弓",
  enName: "Favonius Warbow",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/favoniuswarbow.webp",
  baseAtk: 454,
  subStat: { type: "er", value: 61.25 },
  favonius: true,
  description:
    "★4 基礎攻撃力454 / サブ:元チャ61.3%。会心発生時、無色元素粒子を3個生成（CD12〜6秒）。",
};
