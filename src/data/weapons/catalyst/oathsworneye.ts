import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const oathsworneye: WeaponDef = {
  id: "oathsworneye",
  name: "誓いの明瞳",
  enName: "Oathsworn Eye",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/oathsworneye.webp",
  baseAtk: 565,
  subStat: { type: "atkPct", value: 27.56 },
  passiveStats: (r) => ({
    // 微光なき民: 元素スキル発動後10秒間、元素チャージ効率+24/30/36/42/48%
    // 粒子回収タイミングとほぼ一致するためER最適化へ直接反映
    er: rScale(r, 24, 48),
  }),
  description: "★4 基礎攻撃力565 / サブ:atkPct 27.56 / 元素スキル発動後10s、元素チャージ効率+24〜48%",
};
