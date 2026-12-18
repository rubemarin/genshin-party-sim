import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

interface BlazingTrigger {
  time: number;
  onFieldAtStart: number;
}

export const athousandblazingsuns: WeaponDef = {
  id: "athousandblazingsuns",
  name: "千烈の日輪",
  enName: "A Thousand Blazing Suns",
  category: "claymore",
  rarity: 5,
  icon: "assets/weapons/athousandblazingsuns.webp",
  baseAtk: 741,
  subStat: { type: "cr", value: 11.03 },
  onAction: ({ time, combo, onFieldSeconds, state }) => {
    // 夜明けを照らす暁:
    // 元素スキルまたは元素爆発発動時(10s CD)に「焚光」効果(初期6s)を獲得
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    const readyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.cdReadyAt = time + 10;
    const list = (state.data.triggers as BlazingTrigger[] | undefined) ?? [];
    list.push({ time, onFieldAtStart: onFieldSeconds });
    state.data.triggers = list;
  },
  onHit: ({ time, refinement, hit, isOnField, hasNightsoul, onFieldSeconds, state }) => {
    // Pass 1 で記録された「焚光」開始時刻を時系列に消費
    // ・夜魂の加護状態(ナタキャラ)のとき: 効果×1.75 かつ 待機中は継続時間カウントが停止 (onFieldSecondsベース)
    // ・非ナタキャラのとき: 等倍 かつ 実時間(timeベース)で継続時間消費
    // ・継続中、出場時の通常/重撃元素ダメ命中で+2s延長 (1s CD, 最大3回=+6s)
    const triggers = (state.data.triggers as BlazingTrigger[] | undefined) ?? [];
    let cursor = (state.data.triggerCursor as number | undefined) ?? 0;
    let activeStartClock = (state.data.activeStartClock as number | undefined) ?? -99;
    let activeDuration = (state.data.activeDuration as number | undefined) ?? 0;
    let extended = (state.data.extended as number | undefined) ?? 0;
    let extendReadyAt = (state.data.extendReadyAt as number | undefined) ?? -99;

    while (cursor < triggers.length && triggers[cursor].time <= time + 0.001) {
      const tr = triggers[cursor];
      activeStartClock = hasNightsoul ? tr.onFieldAtStart : tr.time;
      activeDuration = 6.0;
      extended = 0;
      extendReadyAt = -99;
      cursor++;
    }

    const currentClock = hasNightsoul ? onFieldSeconds : time;
    const isActive =
      activeDuration > 0 &&
      currentClock >= activeStartClock - 0.001 &&
      currentClock <= activeStartClock + activeDuration + 0.001;

    if (
      isActive &&
      isOnField &&
      (hit.category === "normal" || hit.category === "charged") &&
      hit.element !== "physical" &&
      extended < 3 &&
      time >= extendReadyAt
    ) {
      extended++;
      extendReadyAt = time + 1.0;
      activeDuration += 2.0;
    }

    state.data.triggerCursor = cursor;
    state.data.activeStartClock = activeStartClock;
    state.data.activeDuration = activeDuration;
    state.data.extended = extended;
    state.data.extendReadyAt = extendReadyAt;

    if (isActive) {
      const mult = hasNightsoul ? 1.75 : 1.0;
      return {
        bonusStats: {
          atkPct: rScale(refinement, 28, 56) * mult,
          cd: rScale(refinement, 20, 40) * mult,
        },
      };
    }
  },
  description: "★5 基礎攻撃力741 / サブ:cr 11.03 / スキル・爆発後6s(最大12s延長,10sCD)攻撃+28〜56%・会心ダメ+20〜40%、夜魂加護時は効果×1.75＆待機中カウント停止",
};
