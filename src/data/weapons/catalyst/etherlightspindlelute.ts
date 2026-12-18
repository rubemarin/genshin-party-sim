import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const etherlightspindlelute: WeaponDef = {
  id: "etherlightspindlelute",
  name: "天光のリュート",
  enName: "Etherlight Spindlelute",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/etherlightspindlelute.webp",
  baseAtk: 510,
  subStat: { type: "er", value: 45.94 },
  onAction: ({ time, refinement, combo, addBuff }) => {
    // 最後の歌い手: 元素スキル発動後の20秒間、装備者の元素熟知+100/125/150/175/200
    if (!isSkillAction(combo)) return;
    const em = rScale(refinement, 100, 200);
    addBuff({
      id: "etherlight-em",
      label: `天光のリュート (熟知+${em})`,
      target: "self",
      start: time,
      duration: 20,
      stats: { em },
    });
  },
  description: "★4 基礎攻撃力510 / サブ:er 45.94 / 元素スキル発動後20s、元素熟知+100〜200",
};
