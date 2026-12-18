import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const blackmarrowlantern: WeaponDef = {
  id: "blackmarrowlantern",
  name: "烏髄の孤灯",
  enName: "Blackmarrow Lantern",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/blackmarrowlantern.webp",
  baseAtk: 454,
  subStat: { type: "em", value: 220.51 },
  passiveStats: (r, ctx) => {
    // 契約の証: 開花ダメ+48/60/72/84/96%、月開花ダメ+12/15/18/21/24%
    // 月兆・満照(月兆キャラ2名以上): 月開花ダメさらに+12/15/18/21/24% (計+24〜48%)
    const bloom = rScale(r, 48, 96);
    const baseLb = rScale(r, 12, 24);
    const lunarBloom = (ctx.moonsignCount ?? 0) >= 2 ? baseLb * 2 : baseLb;
    return {
      reactionDmgBonus: {
        bloom,
        lunarBloom,
      },
    };
  },
  description: "★4 基礎攻撃力454 / サブ:em 220.51 / 開花ダメ+48〜96%・月開花ダメ+12〜24%(月兆・満照時はさらに+12〜24%)",
};
