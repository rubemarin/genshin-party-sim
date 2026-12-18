import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const mailedflower: WeaponDef = {
  id: "mailedflower",
  name: "鉄彩の花",
  enName: "Mailed Flower",
  category: "claymore",
  rarity: 4,
  icon: "assets/weapons/mailedflower.png",
  baseAtk: 565,
  subStat: { type: "em", value: 110.26 },
  onHit: ({ time, refinement, hit, isOnField, reaction, isStellarEvent, addDynamicBuff }) => {
    // 軽やかな花と風に囁く詩:
    // 元素スキルが敵に命中、または元素反応を起こした後8秒間、攻撃力+12/15/18/21/24%、元素熟知+48/60/72/84/96 (出場中のみ発動)
    if (!isOnField) return;
    if (hit.category === "skill" || reaction || isStellarEvent) {
      const atkPct = rScale(refinement, 12, 24);
      const em = rScale(refinement, 48, 96);
      addDynamicBuff({
        id: "mailedflower-buff",
        label: `鉄彩の花 (攻撃力+${atkPct}%・熟知+${em})`,
        target: "self",
        start: time,
        duration: 8,
        stats: { atkPct, em },
      });
    }
  },
  description: "★4 基礎攻撃力565 / サブ:em 110.26 / 出場中のスキル命中または元素反応後8s、攻撃+12〜24%・熟知+48〜96",
};
