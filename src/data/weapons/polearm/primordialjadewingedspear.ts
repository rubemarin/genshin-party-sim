import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const primordialjadewingedspear: WeaponDef = {
  id: "primordialjadewingedspear",
  name: "和璞鳶",
  enName: "Primordial Jade Winged-Spear",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/primordialjadewingedspear.webp",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  onHit: ({ time, refinement, isOnField, state }) => {
    // 正義を貫く鳶の槍:
    // 敵に命中した時(出場中, 0.3s CD)、6秒間攻撃力+3.2/3.9/4.6/5.3/6.0% (最大7層: +22.4〜44.8%)
    // 最大7層時のみ、与えるダメージ+12/15/18/21/24%
    let stacks = (state.data.stacks as number | undefined) ?? 0;
    let expireAt = (state.data.expireAt as number | undefined) ?? -99;
    const icdReadyAt = (state.data.icdReadyAt as number | undefined) ?? -99;

    if (time > expireAt) {
      stacks = 0;
    }

    if (isOnField && time >= icdReadyAt) {
      stacks = Math.min(7, stacks + 1);
      expireAt = time + 6;
      state.data.icdReadyAt = time + 0.3;
    }

    state.data.stacks = stacks;
    state.data.expireAt = expireAt;

    if (stacks > 0 && time <= expireAt) {
      const atkPct = rScale(refinement, 3.2, 6.0) * stacks;
      const maxDmg = stacks >= 7 ? rScale(refinement, 12, 24) : 0;
      return {
        bonusStats: {
          atkPct,
          ...(maxDmg > 0 ? { dmgBonus: { all: maxDmg } } : {}),
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / 命中時(0.3sCD)6s最大7層: 攻撃+3.2〜6.0%/層(最大+22.4〜44.8%)、7層時与ダメ+12〜24%",
};
