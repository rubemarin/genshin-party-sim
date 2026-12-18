import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const tulaytullahsremembrance: WeaponDef = {
  id: "tulaytullahsremembrance",
  name: "トゥライトゥーラの記憶",
  enName: "Tulaytullah's Remembrance",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/tulaytullahsremembrance.webp",
  baseAtk: 674,
  subStat: { type: "cd", value: 44.1 },
  onAction: ({ time, combo, state }) => {
    // 埋もれたサファイアの涙: 元素スキル発動でリセット＆14s間開始
    if (!isSkillAction(combo)) return;
    const starts = (state.data.skillStarts as number[] | undefined) ?? [];
    starts.push(time);
    state.data.skillStarts = starts;
  },
  onSwapOut: ({ time, state }) => {
    // 退場時に効果解除
    const swaps = (state.data.swapTimes as number[] | undefined) ?? [];
    swaps.push(time);
    state.data.swapTimes = swaps;
  },
  onHit: ({ time, refinement, hit, isOnField, state }) => {
    // 毎秒+1層(4.8〜9.6%)、通常命中(0.3s CD)で+2層(9.6〜19.2%)、最大10層(48〜96%通常ダメ)
    const starts = (state.data.skillStarts as number[] | undefined) ?? [];
    const swaps = (state.data.swapTimes as number[] | undefined) ?? [];
    let sCur = (state.data.sCur as number | undefined) ?? 0;
    let swCur = (state.data.swCur as number | undefined) ?? 0;
    let activeStart = (state.data.activeStart as number | undefined) ?? -99;
    let activeEnd = (state.data.activeEnd as number | undefined) ?? -99;
    let hitBonusStacks = (state.data.hitBonusStacks as number | undefined) ?? 0;
    let hitIcd = (state.data.hitIcd as number | undefined) ?? -99;

    while (
      (sCur < starts.length && starts[sCur] <= time + 0.001) ||
      (swCur < swaps.length && swaps[swCur] <= time + 0.001)
    ) {
      const ns = sCur < starts.length ? starts[sCur] : Infinity;
      const nsw = swCur < swaps.length ? swaps[swCur] : Infinity;
      if (nsw < ns) {
        activeStart = -99;
        activeEnd = -99;
        hitBonusStacks = 0;
        swCur++;
      } else {
        activeStart = ns;
        activeEnd = ns + 14;
        hitBonusStacks = 0;
        hitIcd = -99;
        sCur++;
      }
    }

    const active = activeStart >= 0 && time <= activeEnd + 0.001;
    let totalStacks = 0;
    if (active) {
      const timeStacks = Math.max(0, Math.floor(time - activeStart));
      totalStacks = Math.min(10, timeStacks + hitBonusStacks);
      // 通常攻撃命中後(0.3s CD)に+2層
      if (isOnField && hit.category === "normal" && time >= hitIcd) {
        hitBonusStacks = Math.min(10, hitBonusStacks + 2);
        hitIcd = time + 0.3;
        totalStacks = Math.min(10, timeStacks + hitBonusStacks);
      }
    }

    state.data.sCur = sCur;
    state.data.swCur = swCur;
    state.data.activeStart = activeStart;
    state.data.activeEnd = activeEnd;
    state.data.hitBonusStacks = hitBonusStacks;
    state.data.hitIcd = hitIcd;

    if (active && totalStacks > 0 && hit.category === "normal") {
      return {
        bonusStats: {
          dmgBonus: { normal: rScale(refinement, 4.8, 9.6) * totalStacks },
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cd 44.1 / 通常攻撃速度+10%、スキル後14s通常ダメ毎秒+4.8〜9.6%＆通常命中で+9.6〜19.2%(最大+48〜96%,退場リセット)",
};
