import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const surfsup: WeaponDef = {
  id: "surfsup",
  name: "サーフィンタイム",
  enName: "Surf's Up",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/surfsup.png",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    // 水の記憶: 常時HP上限+20/25/30/35/40%
    hpPct: rScale(r, 20, 40),
  }),
  onAction: ({ time, combo, state }) => {
    // 元素スキル発動時(15s CD)、14s間「盛夏」4層獲得
    if (!isSkillAction(combo)) return;
    const readyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.cdReadyAt = time + 15;
    const starts = (state.data.summerStarts as number[] | undefined) ?? [];
    starts.push(time);
    state.data.summerStarts = starts;
  },
  onHit: ({ time, refinement, hit, isOnField, reaction, state }) => {
    const starts = (state.data.summerStarts as number[] | undefined) ?? [];
    let cursor = (state.data.cursor as number | undefined) ?? 0;
    let activeEnd = (state.data.activeEnd as number | undefined) ?? -99;
    let stacks = (state.data.stacks as number | undefined) ?? 0;
    let loseCd = (state.data.loseCd as number | undefined) ?? -99;
    let gainCd = (state.data.gainCd as number | undefined) ?? -99;

    while (cursor < starts.length && starts[cursor] <= time + 0.001) {
      activeEnd = starts[cursor] + 14;
      stacks = 4;
      loseCd = -99;
      gainCd = -99;
      cursor++;
    }

    const active = time <= activeEnd + 0.001;
    let appliedStacks = 0;
    if (active) {
      // 蒸発反応で+1層(1.5s CD, 最大4層)
      if (isOnField && reaction === "vaporize" && time >= gainCd) {
        stacks = Math.min(4, stacks + 1);
        gainCd = time + 1.5;
      }
      appliedStacks = Math.min(4, stacks);
      // 通常攻撃命中後に-1層(1.5s CD) — 今回の通常攻撃には減少前スタックが乗る
      if (isOnField && hit.category === "normal" && time >= loseCd) {
        stacks = Math.max(0, stacks - 1);
        loseCd = time + 1.5;
      }
    }

    state.data.cursor = cursor;
    state.data.activeEnd = activeEnd;
    state.data.stacks = stacks;
    state.data.loseCd = loseCd;
    state.data.gainCd = gainCd;

    if (active && appliedStacks > 0 && hit.category === "normal") {
      return {
        bonusStats: {
          dmgBonus: { normal: rScale(refinement, 12, 24) * appliedStacks },
        },
      };
    }
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / HP+20〜40%、スキル後14s(15sCD)盛夏4層獲得(通常ダメ+12〜24%/層、通常命中で-1層・蒸発で+1層)",
};
