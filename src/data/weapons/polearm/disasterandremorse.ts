import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const disasterandremorse: WeaponDef = {
  id: "disasterandremorse",
  name: "災憾",
  enName: "Disaster and Remorse",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/disasterandremorse.webp",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  onAction: ({ time, combo, state }) => {
    // 元素スキル発動時(18s CD)に17s「抗争の道」＋初期3s「許されざる者(通常/重撃)」＆初期3s「償えぬ者(スキル/爆発)」獲得
    if (!isSkillAction(combo)) return;
    const readyAt = (state.data.procReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.procReadyAt = time + 18;
    const starts = (state.data.conflictStarts as number[] | undefined) ?? [];
    starts.push(time);
    state.data.conflictStarts = starts;
  },
  onSwapOut: ({ time, state }) => {
    // 退場時にすべてのバフと抗争の道を解除
    const swaps = (state.data.swapTimes as number[] | undefined) ?? [];
    swaps.push(time);
    state.data.swapTimes = swaps;
  },
  onHit: ({ time, refinement, hit, hasHexerei, state }) => {
    const starts = (state.data.conflictStarts as number[] | undefined) ?? [];
    const swaps = (state.data.swapTimes as number[] | undefined) ?? [];
    let startCursor = (state.data.startCursor as number | undefined) ?? 0;
    let swapCursor = (state.data.swapCursor as number | undefined) ?? 0;
    let conflictEnd = (state.data.conflictEnd as number | undefined) ?? -99;
    let unforgivableEnd = (state.data.unforgivableEnd as number | undefined) ?? -99; // 通常/重撃バフ
    let irreparableEnd = (state.data.irreparableEnd as number | undefined) ?? -99; // スキル/爆発バフ
    let naCaReady = (state.data.naCaReady as number | undefined) ?? -99;
    let sbReady = (state.data.sbReady as number | undefined) ?? -99;

    // 現在時刻までのスキル開始と退場イベントを時系列順に適用
    while (
      (startCursor < starts.length && starts[startCursor] <= time + 0.001) ||
      (swapCursor < swaps.length && swaps[swapCursor] <= time + 0.001)
    ) {
      const nextStart = startCursor < starts.length ? starts[startCursor] : Infinity;
      const nextSwap = swapCursor < swaps.length ? swaps[swapCursor] : Infinity;
      if (nextSwap < nextStart) {
        conflictEnd = -99;
        unforgivableEnd = -99;
        irreparableEnd = -99;
        swapCursor++;
      } else {
        conflictEnd = nextStart + 17;
        unforgivableEnd = nextStart + 3;
        irreparableEnd = nextStart + 3;
        naCaReady = -99;
        sbReady = -99;
        startCursor++;
      }
    }

    const inConflict = time <= conflictEnd + 0.001;
    const isNaCa = hit.category === "normal" || hit.category === "charged";
    const isSkillBurst = hit.category === "skill" || hit.category === "burst";

    const baseBonus = rScale(refinement, 40, 80) * (hasHexerei ? 1.75 : 1.0);
    let naCaBonus = 0;
    let sbBonus = 0;

    if (inConflict) {
      if (isNaCa && time <= unforgivableEnd + 0.001) {
        naCaBonus = baseBonus;
      }
      if (isSkillBurst && time <= irreparableEnd + 0.001) {
        sbBonus = baseBonus;
      }
      // 命中による相互延長 (+1s, 0.1s CD, 上限は抗争の道終了時刻)
      if (isNaCa && time >= naCaReady) {
        naCaReady = time + 0.1;
        if (irreparableEnd >= time - 0.001) {
          irreparableEnd = Math.min(conflictEnd, irreparableEnd + 1.0);
        }
      } else if (isSkillBurst && time >= sbReady) {
        sbReady = time + 0.1;
        if (unforgivableEnd >= time - 0.001) {
          unforgivableEnd = Math.min(conflictEnd, unforgivableEnd + 1.0);
        }
      }
    }

    state.data.startCursor = startCursor;
    state.data.swapCursor = swapCursor;
    state.data.conflictEnd = conflictEnd;
    state.data.unforgivableEnd = unforgivableEnd;
    state.data.irreparableEnd = irreparableEnd;
    state.data.naCaReady = naCaReady;
    state.data.sbReady = sbReady;

    if (naCaBonus > 0 || sbBonus > 0) {
      return {
        bonusStats: {
          dmgBonus: {
            ...(naCaBonus > 0 ? { normal: naCaBonus, charged: naCaBonus } : {}),
            ...(sbBonus > 0 ? { skill: sbBonus, burst: sbBonus } : {}),
          },
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / スキル後17s(18sCD)通常/重撃とスキル/爆発が相互1s延長で+40〜80%(魔導秘儀時×1.75:+70〜140%)、退場時解除",
};
