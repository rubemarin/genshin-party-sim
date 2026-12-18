import type { WeaponDef } from "../../../types/sim";

/**
 * 祭礼の弓 (Sacrificial Bow) ★4 弓
 * 公式仕様:
 * - 元素スキルが敵にダメージを与えた時、40/50/60/70/80%の確率で元素スキルのCTをリセットする（30/26/22/19/16秒毎に1回）。
 *   （火力パッシブなし。スキルCTリセットによる粒子増分は simulator.ts の isSacrificial で反映）
 */
export const sacrificialbow: WeaponDef = {
  id: "sacrificialbow",
  name: "祭礼の弓",
  enName: "Sacrificial Bow",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/sacrificialbow.png",
  baseAtk: 565,
  subStat: { type: "er", value: 30.63 },
  description:
    "★4 基礎攻撃力565 / サブ:元チャ30.6%。元素スキル命中時、確率でスキルCTリセット（粒子生成増分を反映）。",
};
