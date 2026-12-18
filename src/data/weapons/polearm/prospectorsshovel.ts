import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const prospectorsshovel: WeaponDef = {
  id: "prospectorsshovel",
  name: "金掘りのシャベル",
  enName: "Prospector's Shovel",
  category: "polearm",
  rarity: 4,
  icon: "assets/weapons/prospectorsshovel.png",
  baseAtk: 510,
  subStat: { type: "atkPct", value: 41.35 },
  passiveStats: (r, ctx) => {
    // 迅速果断:
    // ・感電反応ダメージ+48/60/72/84/96%、月感電反応ダメージ+12/15/18/21/24%
    // ・月兆・満照(チーム内ナド・クライ月兆キャラ2名以上): 月感電反応ダメージがさらに+12/15/18/21/24% (計+24〜48%)
    const ecBonus = rScale(r, 48, 96);
    const baseLc = rScale(r, 12, 24);
    const lcBonus = (ctx.moonsignCount ?? 0) >= 2 ? baseLc * 2 : baseLc;
    return {
      reactionDmgBonus: {
        electroCharged: ecBonus,
        lunarCharged: lcBonus,
      },
    };
  },
  description: "★4 基礎攻撃力510 / サブ:atkPct 41.35 / 感電ダメ+48〜96%・月感電ダメ+12〜24%(月兆・満照時はさらに+12〜24%)",
};
