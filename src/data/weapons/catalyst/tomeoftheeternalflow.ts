import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const tomeoftheeternalflow: WeaponDef = {
  id: "tomeoftheeternalflow",
  name: "久遠流転の大典",
  enName: "Tome of the Eternal Flow",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/tomeoftheeternalflow.png",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    // 万世の湧浪: 常時HP上限+16/20/24/28/32%
    hpPct: rScale(r, 16, 32),
  }),
  onHit: ({ time, refinement, hit, isOnField, hasHpChange, state }) => {
    // 現在HP増減時(0.3s CD)、4s間重撃ダメ+14/18/22/26/30% (最大3層: +42〜90%)
    // 3層到達時12s毎にエネルギー+8〜12回復 (Pass 2 事前集計で反映)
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

    if (stacks > 0 && time <= expireAt && hit.category === "charged") {
      return {
        bonusStats: {
          dmgBonus: { charged: rScale(refinement, 14, 30) * stacks },
        },
      };
    }
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / HP+16〜32%、HP増減あり時4s最大3層(0.3sCD): 重撃ダメ+14〜30%/層＆3層時12s毎エネ+8〜12",
};
