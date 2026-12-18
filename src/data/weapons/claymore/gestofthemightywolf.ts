import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rPick } from "../utils";

interface HymnEvent {
  time: number;
  amount: number;
}

export const gestofthemightywolf: WeaponDef = {
  id: "gestofthemightywolf",
  name: "狼の武勲詩",
  enName: "Gest of the Mighty Wolf",
  category: "claymore",
  rarity: 5,
  icon: "assets/weapons/gestofthemightywolf.webp",
  baseAtk: 608,
  subStat: { type: "cr", value: 33.08 },
  onAction: ({ time, combo, state }) => {
    // 不滅の騎士道:
    // ・攻撃速度+10% (タイムライン外仕様)
    // ・元素スキル発動時(+2層)、重撃開始時(+2層)に「四風の詩」獲得 (4s更新, 最大4層, 0.01s CD)
    const events = (state.data.hymnEvents as HymnEvent[] | undefined) ?? [];
    if (isSkillAction(combo)) {
      events.push({ time, amount: 2 });
    }
    if (combo.kind === "charged") {
      events.push({ time, amount: 2 });
    }
    state.data.hymnEvents = events;
  },
  onHit: ({ time, refinement, hit, isOnField, hasHexerei, state }) => {
    // Pass 1 で記録されたスキル/重撃開始イベントを現在時刻まで再生
    const events = (state.data.hymnEvents as HymnEvent[] | undefined) ?? [];
    let cursor = (state.data.hymnCursor as number | undefined) ?? 0;
    let stacks = (state.data.hymnStacks as number | undefined) ?? 0;
    let expireAt = (state.data.hymnExpireAt as number | undefined) ?? -99;
    let lastGainAt = (state.data.hymnLastGainAt as number | undefined) ?? -99;

    const applyGain = (evTime: number, amt: number) => {
      if (evTime < lastGainAt + 0.01) return;
      if (evTime > expireAt) stacks = 0;
      stacks = Math.min(4, stacks + amt);
      expireAt = evTime + 4;
      lastGainAt = evTime;
    };

    while (cursor < events.length && events[cursor].time <= time + 0.001) {
      applyGain(events[cursor].time, events[cursor].amount);
      cursor++;
    }

    // 出場中の通常攻撃命中(+1層) または複合コンボ内の重撃命中(+2層)
    if (isOnField) {
      if (hit.category === "normal") {
        applyGain(time, 1);
      } else if (hit.category === "charged") {
        applyGain(time, 2);
      }
    }

    if (time > expireAt) {
      stacks = 0;
    }

    state.data.hymnCursor = cursor;
    state.data.hymnStacks = stacks;
    state.data.hymnExpireAt = expireAt;
    state.data.hymnLastGainAt = lastGainAt;

    if (stacks > 0) {
      // R1〜R5: 7.5 / 9.5 / 11.5 / 13.5 / 15.5% per stack (最大4層: 30 / 38 / 46 / 54 / 62%)
      const perStack = rPick(refinement, [7.5, 9.5, 11.5, 13.5, 15.5]);
      const total = perStack * stacks;
      return {
        bonusStats: {
          dmgBonus: { all: total },
          ...(hasHexerei ? { cd: total } : {}),
        },
      };
    }
  },
  description: "★5 基礎攻撃力608 / サブ:cr 33.08 / 攻撃速度+10%、通常命中(+1)・スキル(+2)・重撃(+2)で4s最大4層: 全ダメ+7.5〜15.5%/層、魔導秘儀時はさらに会心ダメ+7.5〜15.5%/層",
};
