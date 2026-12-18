import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const flowingpurity: WeaponDef = {
  id: "flowingpurity",
  name: "純水流華",
  enName: "Flowing Purity",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/flowingpurity.webp",
  baseAtk: 565,
  subStat: { type: "atkPct", value: 27.56 },
  onAction: ({ time, refinement, combo, hasHealer, state, addBuff }) => {
    // 未完成の傑作:
    // ・元素スキル発動時(10s CD)、15秒間全元素ダメ+8/10/12/14/16% ＆ HP上限24%の命の契約付与
    // ・ヒーラーあり時のみ、命の契約解除で解除数値1000毎に全元素ダメ+2〜4% (上限12/15/18/21/24%, 15s)
    if (!isSkillAction(combo)) return;
    const readyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.cdReadyAt = time + 10;

    const baseElem = rScale(refinement, 8, 16);
    addBuff({
      id: "flowingpurity-base",
      label: `純水流華 (全元素ダメ+${baseElem}%)`,
      target: "self",
      start: time,
      duration: 15,
      stats: {
        dmgBonus: {
          pyro: baseElem,
          hydro: baseElem,
          electro: baseElem,
          cryo: baseElem,
          dendro: baseElem,
          anemo: baseElem,
          geo: baseElem,
        },
      },
    });

    if (hasHealer) {
      const per1000 = rScale(refinement, 2, 4);
      const cap = rScale(refinement, 12, 24);
      addBuff({
        id: "flowingpurity-bond",
        label: "純水流華・命の契約解除 (全元素ダメ追加)",
        target: "self",
        start: time,
        duration: 15,
        dynamic: ({ sourceStats }) => {
          const clearedHp = sourceStats.hp * 0.24;
          const extra = Math.min(cap, (clearedHp / 1000) * per1000);
          return {
            dmgBonus: {
              pyro: extra,
              hydro: extra,
              electro: extra,
              cryo: extra,
              dendro: extra,
              anemo: extra,
              geo: extra,
            },
          };
        },
      });
    }
  },
  description: "★4 基礎攻撃力565 / サブ:atkPct 27.56 / スキル後15s(10sCD)全元素+8〜16%、ヒーラーあり時は命の契約クリアでさらに全元素+最大12〜24%",
};
