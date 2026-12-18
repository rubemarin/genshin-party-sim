import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const sacrificialjade: WeaponDef = {
  id: "sacrificialjade",
  name: "古祠の瓏",
  enName: "Sacrificial Jade",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/sacrificialjade.png",
  baseAtk: 454,
  subStat: { type: "cr", value: 36.75 },
  onHit: ({ refinement, currentStaySeconds, lastOffFieldSeconds }) => {
    // 碧玉の流転: 待機時間が5秒を超えるとHP上限+32〜64%・熟知+40〜80、出場10秒経過で解除
    if (lastOffFieldSeconds >= 5.0 && currentStaySeconds <= 10.0) {
      return {
        bonusStats: {
          hpPct: rScale(refinement, 32, 64),
          em: rScale(refinement, 40, 80),
        },
      };
    }
  },
  description: "★4 基礎攻撃力454 / サブ:cr 36.75 / 5s以上待機でHP+32〜64%・熟知+40〜80(出場10s超過で解除)",
};
