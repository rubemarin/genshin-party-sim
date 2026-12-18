import type { WeaponDef } from "../../../types/sim";
import { isInWindows, isSkillAction, pushWindow, rScale } from "../utils";

export const azurelight: WeaponDef = {
  id: "azurelight",
  name: "蒼耀",
  enName: "Azurelight",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/azurelight.png",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  onAction: ({ time, refinement, combo, state, addBuff }) => {
    // 白山の贈り物: 元素スキル発動後の12秒間、攻撃力+24〜48%
    if (isSkillAction(combo)) {
      pushWindow(state.data, "skillWindows", time, 12);
      const atkPct = rScale(refinement, 24, 48);
      addBuff({
        id: "azurelight-base",
        label: `蒼耀 (攻撃力+${atkPct}%)`,
        target: "self",
        start: time,
        duration: 12,
        stats: { atkPct },
      });
    }
  },
  onHit: ({ time, refinement, isEnergyZero, state }) => {
    // 継続中、装備者の元素エネルギーが0の時のみ、攻撃力がさらに+24〜48%、会心ダメージ+40〜80%
    if (isEnergyZero && isInWindows(state.data, "skillWindows", time)) {
      return {
        bonusStats: {
          atkPct: rScale(refinement, 24, 48),
          cd: rScale(refinement, 40, 80),
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / スキル後12s攻撃+24〜48%、エネルギー0中さらに攻撃+24〜48%・会心ダメ+40〜80%",
};
