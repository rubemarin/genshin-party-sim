import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const balladofthefjords: WeaponDef = {
  id: "balladofthefjords",
  name: "フィヨルドの歌",
  enName: "Ballad of the Fjords",
  category: "polearm",
  rarity: 4,
  icon: "assets/weapons/balladofthefjords.png",
  baseAtk: 510,
  subStat: { type: "cr", value: 27.56 },
  passiveStats: (r, ctx) => {
    // 氷原の諸物語: チーム内に異なる元素タイプのキャラが3名以上いる時のみ、元素熟知+120/150/180/210/240
    const distinctElements = new Set(
      (ctx.partyElements ?? []).filter((e) => e !== "physical"),
    ).size;
    if (distinctElements < 3) return {};
    return { em: rScale(r, 120, 240) };
  },
  description: "★4 基礎攻撃力510 / サブ:cr 27.56 / チーム内異元素3種以上の時のみ元素熟知+120〜240",
};
