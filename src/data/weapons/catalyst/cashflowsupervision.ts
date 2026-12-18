import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const cashflowsupervision: WeaponDef = {
  id: "cashflowsupervision",
  name: "凛流の監視者",
  enName: "Cashflow Supervision",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/cashflowsupervision.webp",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  passiveStats: (r) => ({
    // 黄金の血潮: 常時攻撃力+16/20/24/28/32%
    atkPct: rScale(r, 16, 32),
  }),
  onHit: ({ time, refinement, isOnField, hasHpChange, state }) => {
    // 現在HP増減時(0.3s CD)、4s最大3層:
    // 通常+16〜32%/層 (最大+48〜96%)、重撃+14〜28%/層 (最大+42〜84%)、星電導+14〜28%/層 (最大+42〜84%)
    if (!hasHpChange) return;

    let stacks = (state.data.stacks as number | undefined) ?? 0;
    let expireAt = (state.data.expireAt as number | undefined) ?? -99;
    const icd = (state.data.icd as number | undefined) ?? -99;

    if (time > expireAt) {
      stacks = 0;
    }
    if (isOnField && time >= icd) {
      stacks = Math.min(3, stacks + 1);
      expireAt = time + 4;
      state.data.icd = time + 0.3;
    }
    state.data.stacks = stacks;
    state.data.expireAt = expireAt;

    if (stacks > 0 && time <= expireAt) {
      return {
        bonusStats: {
          dmgBonus: {
            normal: rScale(refinement, 16, 32) * stacks,
            charged: rScale(refinement, 14, 28) * stacks,
          },
          stellarConductDmgBonus: rScale(refinement, 14, 28) * stacks,
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / 攻撃+16〜32%、HP増減あり時4s最大3層: 通常+16〜32%/層・重撃+14〜28%/層・星電導+14〜28%/層",
};
