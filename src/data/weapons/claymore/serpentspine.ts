import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const serpentspine: WeaponDef = {
  id: "serpentspine",
  name: "螭龍の剣",
  enName: "Serpent Spine",
  category: "claymore",
  rarity: 4,
  icon: "assets/weapons/serpentspine.webp",
  baseAtk: 510,
  subStat: { type: "cr", value: 27.56 },
  onHit: ({ refinement, onFieldSeconds, rotationMode, damageTakenCount }) => {
    // 破浪: フィールド滞在4秒毎に与ダメ+6/7/8/9/10% (最大5層: +30/35/40/45/50%、退場リセットなし)
    // 無シールドで被弾するたびに1層減少（シールドで吸収した場合は維持）
    const initialStacks = rotationMode === "spiral" ? 5 : 0;
    const rawStacks = Math.min(5, initialStacks + Math.floor(onFieldSeconds / 4));
    const stacks = Math.max(0, rawStacks - damageTakenCount);
    if (stacks > 0) {
      const perStack = rScale(refinement, 6, 10);
      return {
        bonusStats: {
          dmgBonus: { all: perStack * stacks },
        },
      };
    }
  },
  description: "★4 基礎攻撃力510 / サブ:cr 27.56 / 出場4s毎に与ダメ+6〜10%(最大5層:+30〜50%)、螺旋は開幕5層・幽境は滞在時間連動",
};
