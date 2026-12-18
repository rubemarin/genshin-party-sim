import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, countActiveStacks, isInWindows, isSkillAction, pushWindow, rScale } from "../utils";

export const newbough: WeaponDef = {
  id: "newbough",
  name: "新たなる枝",
  enName: "New Bough",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/newbough.webp",
  baseAtk: 510,
  subStat: { type: "cd", value: 55.13 },
  onAction: ({ time, combo, state }) => {
    // 蔓生の葉脈: 元素スキル発動後の12秒間、攻撃命中時に「繁茂」獲得可能
    if (isSkillAction(combo)) {
      pushWindow(state.data, "skillWindows", time, 12);
    }
  },
  onHit: ({ time, refinement, hasStellar, state }) => {
    // スキル後12秒以内の攻撃命中時(1s CD, 待機中可)に「繁茂」獲得(6s, 最大3層)
    // 通常: 1層につき攻撃+4〜8%・熟知+20〜40
    // 輝映・星閃(hasStellar): 1層につき攻撃+6〜12%・熟知+20〜40、さらに星反応ダメ+8〜16%
    if (isInWindows(state.data, "skillWindows", time)) {
      const nextAt = (state.data.stackCd as number | undefined) ?? -99;
      if (time >= nextAt) {
        state.data.stackCd = time + 1.0;
        addIndependentStack(state.data, "flourishStacks", time, 6, 3);
      }
    }
    const stacks = countActiveStacks(state.data, "flourishStacks", time);
    if (stacks > 0) {
      const atkPerStack = hasStellar ? rScale(refinement, 6, 12) : rScale(refinement, 4, 8);
      const emPerStack = rScale(refinement, 20, 40);
      return {
        bonusStats: {
          atkPct: atkPerStack * stacks,
          em: emPerStack * stacks,
          stellarDmgBonus: hasStellar ? rScale(refinement, 8, 16) : 0,
        },
      };
    }
  },
  description: "★4 基礎攻撃力510 / サブ:cd 55.13 / スキル後12s間の命中で繁茂(最大3層・6s): 攻撃+4〜8%/層(星閃時6〜12%/層)・熟知+20〜40/層・星閃時星反応+8〜16%",
};
