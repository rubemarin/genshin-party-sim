import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const wintersheavyheart: WeaponDef = {
  id: "wintersheavyheart",
  name: "雪に沈む心",
  enName: "Winter's Heavy Heart",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/wintersheavyheart.webp",
  baseAtk: 510,
  subStat: { type: "cd", value: 55.13 },
  passiveStats: (r, ctx) => {
    // チーム内の氷元素キャラ1名につき熟知+24/30/36/42/48、雷元素キャラ1名につき攻撃力+4.8/6.0/7.2/8.4/9.6% (計最大4名)
    const els = ctx.partyElements ?? [];
    let cryo = 0;
    let electro = 0;
    for (const el of els) {
      if (cryo + electro >= 4) break;
      if (el === "cryo") cryo++;
      else if (el === "electro") electro++;
    }
    return {
      em: cryo * rScale(r, 24, 48),
      atkPct: electro * rScale(r, 4.8, 9.6),
    };
  },
  description: "★4 基礎攻撃力510 / サブ:cd 55.13 / チーム内氷キャラ毎に熟知+24〜48、雷キャラ毎に攻撃力+4.8〜9.6%",
};
