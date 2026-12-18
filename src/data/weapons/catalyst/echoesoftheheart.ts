import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const echoesoftheheart: WeaponDef = {
  id: "echoesoftheheart",
  name: "胸中の谺",
  enName: "Echoes of the Heart",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/echoesoftheheart.webp",
  baseAtk: 565,
  subStat: { type: "atkPct", value: 27.56 },
  onHit: ({ time, refinement, reaction, isStellarEvent, addDynamicBuff }) => {
    // 誓いの谺 (Echo of a Vow, 待機中発動可):
    // ・元素反応発動後12秒間、装備者の元素熟知+60/75/90/105/120
    // ・星反応発動後12秒間、装備者が与える星反応ダメージ+16/20/24/28/32%
    if (reaction || isStellarEvent) {
      const em = rScale(refinement, 60, 120);
      addDynamicBuff({
        id: "echoes-em",
        label: `胸中の谺 (熟知+${em})`,
        target: "self",
        start: time,
        duration: 12,
        stats: { em },
      });
    }
    if (isStellarEvent) {
      const stellarDmgBonus = rScale(refinement, 16, 32);
      addDynamicBuff({
        id: "echoes-stellar",
        label: `胸中の谺 (星反応+${stellarDmgBonus}%)`,
        target: "self",
        start: time,
        duration: 12,
        stats: { stellarDmgBonus },
      });
    }
  },
  description: "★4 基礎攻撃力565 / サブ:atkPct 27.56 / 元素反応後12s熟知+60〜120、星反応後12s星反応ダメ+16〜32%(待機発動可)",
};
