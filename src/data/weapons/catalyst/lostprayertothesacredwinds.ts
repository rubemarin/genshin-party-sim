import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const lostprayertothesacredwinds: WeaponDef = {
  id: "lostprayertothesacredwinds",
  name: "四風原典",
  enName: "Lost Prayer to the Sacred Winds",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/lostprayertothesacredwinds.webp",
  baseAtk: 608,
  subStat: { type: "cr", value: 33.08 },
  onHit: ({ refinement, isOnField, currentStaySeconds }) => {
    // 尽きない恵み: 移動速度+10%、出場中4秒毎に元素ダメ+8/10/12/14/16% (最大4層: +32〜64%、退場時リセット)
    if (!isOnField) return;
    const stacks = Math.min(4, Math.floor(currentStaySeconds / 4));
    if (stacks > 0) {
      const dmg = rScale(refinement, 8, 16) * stacks;
      return {
        bonusStats: {
          dmgBonus: {
            pyro: dmg,
            hydro: dmg,
            electro: dmg,
            cryo: dmg,
            dendro: dmg,
            anemo: dmg,
            geo: dmg,
          },
        },
      };
    }
  },
  description: "★5 基礎攻撃力608 / サブ:cr 33.08 / 出場4s毎に全元素ダメ+8〜16%(最大4層:+32〜64%、退場時リセット)",
};
