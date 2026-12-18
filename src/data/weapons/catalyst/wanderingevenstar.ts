import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const wanderingevenstar: WeaponDef = {
  id: "wanderingevenstar",
  name: "彷徨える星",
  enName: "Wandering Evenstar",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/wanderingevenstar.webp",
  baseAtk: 510,
  subStat: { type: "em", value: 165.38 },
  convertStats: (r, stats) => ({
    // 荒野の宵星: 10秒毎に12秒間(実質常時)、装備者の熟知の24/30/36/42/48%を装備者の攻撃力に加算
    atkFlat: stats.em * (rScale(r, 24, 48) / 100),
  }),
  onPartyAction: ({ time, refinement, state, addBuff }) => {
    // 10秒毎に12秒間、装備者以外のチーム全員へ上記攻撃力加算の30%(=熟知の7.2〜14.4%)を配布 (待機中発動可)
    const nextAt = (state.data.nextTriggerAt as number | undefined) ?? -99;
    if (time < nextAt) return;
    state.data.nextTriggerAt = time + 10;

    const selfRate = rScale(refinement, 24, 48) / 100;
    const teamRate = selfRate * 0.3;
    addBuff({
      id: "wanderingevenstar-team",
      label: "彷徨える星 (熟知参照チーム攻撃力配布)",
      target: "party",
      start: time,
      duration: 12,
      dynamic: ({ sourceSlot, sourceStats, targetSlot }) => {
        if (sourceSlot.charId === targetSlot.charId) return {};
        return { atkFlat: sourceStats.em * teamRate };
      },
    });
  },
  description: "★4 基礎攻撃力510 / サブ:em 165.38 / 10s毎12s、熟知の24〜48%を自身攻撃力加算＆その30%(7.2〜14.4%)を他味方へ配布(待機可)",
};
