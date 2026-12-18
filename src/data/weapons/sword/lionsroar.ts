import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const lionsroar: WeaponDef = {
  id: "lionsroar",
  name: "匣中龍吟",
  enName: "Lion's Roar",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/lionsroar.webp",
  baseAtk: 510,
  subStat: { type: "atkPct", value: 41.35 },
  onHit: ({ refinement, hasAura }) => {
    // 炎と雷の破滅: 炎元素または雷元素の影響を受けた敵に対するダメージ+20〜36%
    if (hasAura("pyro") || hasAura("electro")) {
      return {
        bonusStats: { dmgBonus: { all: rScale(refinement, 20, 36) } },
      };
    }
  },
  description: "★4 基礎攻撃力510 / サブ:atkPct 41.35 / 炎または雷元素付着中の敵へのダメージ+20〜36%",
};
