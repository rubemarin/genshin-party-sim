import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const staffofthescarletsands: WeaponDef = {
  id: "staffofthescarletsands",
  name: "赤砂の杖",
  enName: "Staff of the Scarlet Sands",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/staffofthescarletsands.webp",
  baseAtk: 542,
  subStat: { type: "cr", value: 44.1 },
  convertStats: (r, stats) => ({
    // 蜃気楼の果ての熱夢: 常時、装備者の元素熟知の52/65/78/91/104%を攻撃力として加算
    atkFlat: stats.em * (rScale(r, 52, 104) / 100),
  }),
  onHit: ({ time, refinement, hit, isOnField, stats, state, addDynamicBuff }) => {
    // 動的EMバフ(ナヒーダQ・スクロース等)の常時52%変換増分を常時反映しつつ、
    // 出場中の元素スキル命中時に10秒間「赤砂の夢」+1層(最大3層): 1層につき元素熟知の28/35/42/49/56%を攻撃力加算
    let stacks = (state.data.stacks as number | undefined) ?? 0;
    let expireAt = (state.data.expireAt as number | undefined) ?? -99;
    if (time > expireAt) {
      stacks = 0;
    }

    if (isOnField && hit.category === "skill") {
      stacks = Math.min(3, stacks + 1);
      expireAt = time + 10;
      state.data.stacks = stacks;
      state.data.expireAt = expireAt;
    }

    const baseRate = rScale(refinement, 52, 104) / 100;
    const stackRate = rScale(refinement, 28, 56) / 100;
    const staticEm = stats.em;
    const activeStacks = time <= expireAt ? stacks : 0;

    addDynamicBuff({
      id: "scarletsands-dyn",
      label:
        activeStacks > 0
          ? `赤砂の杖 (${activeStacks}層 熟知→攻撃変換)`
          : "赤砂の杖 (動的熟知→攻撃変換)",
      target: "self",
      start: time,
      duration: activeStacks > 0 ? Math.max(0.05, expireAt - time) : 0.05,
      dynamic: ({ sourceStats }) => {
        const extraDynamicEm = Math.max(0, sourceStats.em - staticEm);
        const atkFlat =
          extraDynamicEm * baseRate + sourceStats.em * stackRate * activeStacks;
        return atkFlat > 0 ? { atkFlat } : {};
      },
    });
  },
  description: "★5 基礎攻撃力542 / サブ:cr 44.1 / 常時熟知の52〜104%を攻撃力加算、スキル命中で10s最大3層:熟知の28〜56%/層をさらに攻撃力加算",
};
