import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, countActiveStacks, rScale } from "../utils";

export const wolffang: WeaponDef = {
  id: "wolffang",
  name: "狼牙",
  enName: "Wolf-Fang",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/wolffang.webp",
  baseAtk: 510,
  subStat: { type: "cr", value: 27.56 },
  passiveStats: (r) => ({
    dmgBonus: {
      skill: rScale(r, 16, 32),
      burst: rScale(r, 16, 32),
    },
  }),
  onHit: ({ time, refinement, hit, state }) => {
    // 蒼き狼の北風:
    // ・スキル命中時: スキル会心率+2〜4%/層(10s, 最大4層, 0.1s CD)
    // ・爆発命中時: 爆発会心率+2〜4%/層(10s, 最大4層, 0.1s CD)
    const perStack = rScale(refinement, 2, 4);
    if (hit.category === "skill") {
      const nextAt = (state.data.skillCd as number | undefined) ?? -99;
      if (time >= nextAt) {
        state.data.skillCd = time + 0.1;
        addIndependentStack(state.data, "skillStacks", time, 10, 4);
      }
      const stacks = countActiveStacks(state.data, "skillStacks", time);
      if (stacks > 0) {
        return { bonusStats: { categoryCr: { skill: perStack * stacks } } };
      }
    } else if (hit.category === "burst") {
      const nextAt = (state.data.burstCd as number | undefined) ?? -99;
      if (time >= nextAt) {
        state.data.burstCd = time + 0.1;
        addIndependentStack(state.data, "burstStacks", time, 10, 4);
      }
      const stacks = countActiveStacks(state.data, "burstStacks", time);
      if (stacks > 0) {
        return { bonusStats: { categoryCr: { burst: perStack * stacks } } };
      }
    }
  },
  description: "★4 基礎攻撃力510 / サブ:cr 27.56 / スキル・爆発ダメ+16〜32%、スキル命中時スキルCR+2〜4%×4層、爆発命中時爆発CR+2〜4%×4層(10s)",
};
