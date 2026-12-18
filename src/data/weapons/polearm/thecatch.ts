import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const thecatch: WeaponDef = {
  id: "thecatch",
  name: "「漁獲」",
  enName: "\"The Catch\"",
  category: "polearm",
  rarity: 4,
  icon: "assets/weapons/thecatch.webp",
  baseAtk: 510,
  subStat: { type: "er", value: 45.94 },
  passiveStats: (r) => ({
    // 船唄: 元素爆発ダメージ+16/20/24/28/32%、元素爆発の会心率+6/7.5/9/10.5/12% (爆発限定)
    dmgBonus: { burst: rScale(r, 16, 32) },
    categoryCr: { burst: rScale(r, 6, 12) },
  }),
  description: "★4 基礎攻撃力510 / サブ:er 45.94 / 元素爆発ダメ+16〜32%・元素爆発会心率+6〜12%",
};
