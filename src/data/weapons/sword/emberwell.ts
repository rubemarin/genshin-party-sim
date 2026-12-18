import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const emberwell: WeaponDef = {
  id: "emberwell",
  name: "導炎の源",
  enName: "Emberwell",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/emberwell.webp",
  baseAtk: 510,
  subStat: { type: "em", value: 165.38 },
  onHit: ({ time, refinement, reaction, isStellarEvent, addDynamicBuff }) => {
    // 雪原に燃ゆる星火:
    // ・元素反応を起こしてからの12秒間、装備者の攻撃力+16〜32% (待機中発動可)
    // ・星反応を起こしてからの12秒間、装備者が与える星反応ダメージ+16〜32% (待機中発動可)
    if (reaction || isStellarEvent) {
      const atkPct = rScale(refinement, 16, 32);
      addDynamicBuff({
        id: "emberwell-atk",
        label: `導炎の源 (攻撃力+${atkPct}%)`,
        target: "self",
        start: time,
        duration: 12,
        stats: { atkPct },
      });
    }
    if (isStellarEvent) {
      const stellarDmgBonus = rScale(refinement, 16, 32);
      addDynamicBuff({
        id: "emberwell-stellar",
        label: `導炎の源 (星反応+${stellarDmgBonus}%)`,
        target: "self",
        start: time,
        duration: 12,
        stats: { stellarDmgBonus },
      });
    }
  },
  description: "★4 基礎攻撃力510 / サブ:em 165.38 / 元素反応後12s攻撃+16〜32%、星反応後12s星反応ダメ+16〜32%(待機発動可)",
};
