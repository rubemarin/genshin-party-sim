import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const athousandfloatingdreams: WeaponDef = {
  id: "athousandfloatingdreams",
  name: "千夜に浮かぶ夢",
  enName: "A Thousand Floating Dreams",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/athousandfloatingdreams.webp",
  baseAtk: 542,
  subStat: { type: "em", value: 264.61 },
  passiveStats: (r, ctx) => {
    // 千夜の暁歌: 装備者以外のチームメンバーの元素タイプに応じて最大3層:
    // ・装備者と同元素1名毎に 熟知+32/40/48/56/64
    // ・装備者と異元素1名毎に 装備者元素ダメ+10/14/18/22/26%
    const els = ctx.partyElements ?? [];
    let same = -1; // 装備者自身を除く
    let diff = 0;
    for (const el of els) {
      if (el === ctx.element) same++;
      else diff++;
    }
    same = Math.max(0, Math.min(3, same));
    diff = Math.max(0, Math.min(3, diff));
    return {
      em: same * rScale(r, 32, 64),
      dmgBonus: diff > 0 ? { [ctx.element]: diff * rScale(r, 10, 26) } : {},
    };
  },
  teamBuff: (r) => ({
    // 装備者以外のチーム全員の元素熟知+40/42/44/46/48 (simulator.ts で本人除外)
    em: rScale(r, 40, 48),
  }),
  description: "★5 基礎攻撃力542 / サブ:em 264.61 / 他メンバー同元素毎EM+32〜64・異元素毎自元素ダメ+10〜26%、他味方EM+40〜48",
};
