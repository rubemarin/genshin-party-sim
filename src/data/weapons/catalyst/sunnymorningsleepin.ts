import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const sunnymorningsleepin: WeaponDef = {
  id: "sunnymorningsleepin",
  name: "寝正月の初晴",
  enName: "Sunny Morning Sleep-In",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/sunnymorningsleepin.png",
  baseAtk: 542,
  subStat: { type: "em", value: 264.61 },
  onHit: ({ time, refinement, hit, isOnField, reaction, isStellarSwirlEvent, addDynamicBuff }) => {
    // 湯屋と鷹と鳴神: 出場中の3トリガーが独立に重複
    // ①拡散または星拡散を起こした後6s: 熟知+120/150/180/210/240
    // ②元素スキル命中後9s: 熟知+96/120/144/168/192
    // ③元素爆発命中後30s: 熟知+32/40/48/56/64
    if (!isOnField) return;
    if (reaction === "swirl" || isStellarSwirlEvent) {
      const em = rScale(refinement, 120, 240);
      addDynamicBuff({
        id: "sunnymorning-swirl",
        label: `寝正月の初晴・拡散 (熟知+${em})`,
        target: "self",
        start: time,
        duration: 6,
        stats: { em },
      });
    }
    if (hit.category === "skill") {
      const em = rScale(refinement, 96, 192);
      addDynamicBuff({
        id: "sunnymorning-skill",
        label: `寝正月の初晴・スキル (熟知+${em})`,
        target: "self",
        start: time,
        duration: 9,
        stats: { em },
      });
    }
    if (hit.category === "burst") {
      const em = rScale(refinement, 32, 64);
      addDynamicBuff({
        id: "sunnymorning-burst",
        label: `寝正月の初晴・爆発 (熟知+${em})`,
        target: "self",
        start: time,
        duration: 30,
        stats: { em },
      });
    }
  },
  description: "★5 基礎攻撃力542 / サブ:em 264.61 / 拡散・星拡散後6s熟知+120〜240、スキル命中9s熟知+96〜192、爆発命中30s熟知+32〜64",
};
