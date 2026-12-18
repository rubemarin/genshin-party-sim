import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const starsealededict: WeaponDef = {
  id: "starsealededict",
  name: "秘星の聖典",
  enName: "Starsealed Edict",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/starsealededict.webp",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    // 暁星の流尾 (Dawnstar's Flowing Tail): 常時会心ダメ+24/30/36/42/48%
    cd: rScale(r, 24, 48),
  }),
  onAction: ({ time, combo, state }) => {
    // 元素スキル発動時、20s間「晶化複合」(熟知+48〜96)を獲得し、「燃焼の律」層数をリセット
    if (!isSkillAction(combo)) return;
    const starts = (state.data.skillStarts as number[] | undefined) ?? [];
    starts.push(time);
    state.data.skillStarts = starts;
  },
  onPartyHit: ({ time, reaction, transformative, isLunarBloom, isLunarCharged, isLunarCrystallize, isStellarSwirl, state }) => {
    // 「晶化複合」継続中にチーム内キャラが元素反応を起こすと「燃焼の律」+1層(最大3層、待機中可)
    const starts = (state.data.skillStarts as number[] | undefined) ?? [];
    let cursor = (state.data.cursor as number | undefined) ?? 0;
    let activeEnd = (state.data.activeEnd as number | undefined) ?? -99;
    let stacks = (state.data.stacks as number | undefined) ?? 0;

    while (cursor < starts.length && starts[cursor] <= time + 0.001) {
      activeEnd = starts[cursor] + 20;
      stacks = 0; // スキル再発動でリセット
      cursor++;
    }

    const active = time <= activeEnd + 0.001;
    const hasReaction = Boolean(
      reaction || transformative || isLunarBloom || isLunarCharged || isLunarCrystallize || isStellarSwirl,
    );
    if (active && hasReaction) {
      stacks = Math.min(3, stacks + 1);
    } else if (!active) {
      stacks = 0;
    }

    state.data.cursor = cursor;
    state.data.activeEnd = activeEnd;
    state.data.stacks = stacks;
  },
  onHit: ({ time, refinement, hasStellar, state }) => {
    const starts = (state.data.skillStarts as number[] | undefined) ?? [];
    let cursor = (state.data.cursor as number | undefined) ?? 0;
    let activeEnd = (state.data.activeEnd as number | undefined) ?? -99;
    let stacks = (state.data.stacks as number | undefined) ?? 0;

    while (cursor < starts.length && starts[cursor] <= time + 0.001) {
      activeEnd = starts[cursor] + 20;
      stacks = 0;
      cursor++;
    }

    state.data.cursor = cursor;
    state.data.activeEnd = activeEnd;

    if (time <= activeEnd + 0.001) {
      const baseEm = rScale(refinement, 48, 96);
      const stackEm = rScale(refinement, 24, 48) * stacks;
      const stellarCd = hasStellar ? rScale(refinement, 12, 24) * stacks : 0;
      return {
        bonusStats: {
          em: baseEm + stackEm,
          ...(stellarCd > 0 ? { stellarCdBonus: stellarCd } : {}),
        },
      };
    }
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / 会心ダメ+24〜48%、スキル後20s熟知+48〜96、チーム反応毎に熟知+24〜48(最大3層)＆星電導会心ダメ+12〜24%/層",
};
