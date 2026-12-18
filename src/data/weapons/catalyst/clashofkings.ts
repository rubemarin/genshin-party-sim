import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const clashofkings: WeaponDef = {
  id: "clashofkings",
  name: "諸王の対局",
  enName: "Clash of Kings",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/clashofkings.webp",
  baseAtk: 510,
  subStat: { type: "cr", value: 27.56 },
  onAction: ({ time, combo, state }) => {
    // 昼夜を問わず (Without Heed for Day nor Night):
    // 元素スキル発動時(12s CD)、6s間「盤上の法」(攻撃+20〜40%・熟知+100〜200)獲得
    if (!isSkillAction(combo)) return;
    const readyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.cdReadyAt = time + 12;
    const starts = (state.data.starts as number[] | undefined) ?? [];
    starts.push(time);
    state.data.starts = starts;
  },
  onHit: ({ time, refinement, hit, isOnField, state }) => {
    // 「盤上の法」継続中、出場時の重撃命中で1回のみ継続時間+6s延長 (最大計12s)
    const starts = (state.data.starts as number[] | undefined) ?? [];
    let cursor = (state.data.cursor as number | undefined) ?? 0;
    let activeEnd = (state.data.activeEnd as number | undefined) ?? -99;
    let canExtend = (state.data.canExtend as boolean | undefined) ?? false;

    while (cursor < starts.length && starts[cursor] <= time + 0.001) {
      activeEnd = starts[cursor] + 6;
      canExtend = true;
      cursor++;
    }

    const active = time <= activeEnd + 0.001;
    if (active && canExtend && isOnField && hit.category === "charged") {
      activeEnd += 6;
      canExtend = false;
    }

    state.data.cursor = cursor;
    state.data.activeEnd = activeEnd;
    state.data.canExtend = canExtend;

    if (active) {
      return {
        bonusStats: {
          atkPct: rScale(refinement, 20, 40),
          em: rScale(refinement, 100, 200),
        },
      };
    }
  },
  description: "★4 基礎攻撃力510 / サブ:cr 27.56 / スキル後6s(12sCD)攻撃+20〜40%・熟知+100〜200、継続中の重撃命中で+6s延長(最大12s)",
};
