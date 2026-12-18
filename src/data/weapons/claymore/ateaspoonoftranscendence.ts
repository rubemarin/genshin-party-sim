import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const ateaspoonoftranscendence: WeaponDef = {
  id: "ateaspoonoftranscendence",
  name: "超越の鍵",
  enName: "A Teaspoon of Transcendence",
  category: "claymore",
  rarity: 5,
  icon: "assets/weapons/ateaspoonoftranscendence.webp",
  baseAtk: 674,
  subStat: { type: "cd", value: 44.1 },
  passiveStats: (r) => ({
    // 白の女王への昇格 (White Fairy's Queening): 常時攻撃力+28/35/42/49/56%
    atkPct: rScale(r, 28, 56),
  }),
  onHit: ({ time, refinement, hit, state }) => {
    // 装備者の重撃が敵に命中するたびに(0.2s CD)、「超越」+1層 (5s継続時間更新, 最大3層):
    // 1層ごとに星電導・星拡散反応ダメージ+16/20/24/28/32% (最大+48〜96%)
    let stacks = (state.data.stacks as number | undefined) ?? 0;
    let expireAt = (state.data.expireAt as number | undefined) ?? -99;
    const icdReadyAt = (state.data.icdReadyAt as number | undefined) ?? -99;

    if (time > expireAt) {
      stacks = 0;
    }

    if (hit.category === "charged" && time >= icdReadyAt) {
      stacks = Math.min(3, stacks + 1);
      expireAt = time + 5;
      state.data.icdReadyAt = time + 0.2;
    }

    state.data.stacks = stacks;
    state.data.expireAt = expireAt;

    if (stacks > 0 && time <= expireAt) {
      return {
        bonusStats: {
          stellarDmgBonus: rScale(refinement, 16, 32) * stacks,
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cd 44.1 / 常時攻撃+28〜56%、重撃命中(0.2sCD)で5s最大3層: 星反応ダメ+16〜32%/層(最大+48〜96%)",
};
