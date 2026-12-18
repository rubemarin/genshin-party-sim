import type { WeaponDef } from "../../../types/sim";
import { isInWindows, isSkillAction, pushWindow, rScale } from "../utils";

export const reliquaryoftruth: WeaponDef = {
  id: "reliquaryoftruth",
  name: "真言の匣",
  enName: "Reliquary of Truth",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/reliquaryoftruth.webp",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    // 虚妄の精髄: 常時会心率+8/10/12/14/16%
    cr: rScale(r, 8, 16),
  }),
  onAction: ({ time, combo, state }) => {
    // 元素スキル発動時、12s間「嘘の秘訣」(熟知+80〜160)
    if (isSkillAction(combo)) {
      pushWindow(state.data, "liesWindows", time, 12);
    }
  },
  onHit: ({ time, refinement, isLunarBloomEvent, state }) => {
    // 装備者が月開花ダメージを与えると4s間「真実の月」(会心ダメ+24〜48%)
    // 両方同時有効時、それぞれの効果が+50%(×1.5 → 熟知+120〜240, 会心ダメ+36〜72%)
    if (isLunarBloomEvent) {
      state.data.moonUntil = time + 4;
    }

    const hasLies = isInWindows(state.data, "liesWindows", time);
    const hasMoon = time <= ((state.data.moonUntil as number | undefined) ?? -99);

    if (hasLies || hasMoon) {
      const mult = hasLies && hasMoon ? 1.5 : 1.0;
      return {
        bonusStats: {
          ...(hasLies ? { em: rScale(refinement, 80, 160) * mult } : {}),
          ...(hasMoon ? { cd: rScale(refinement, 24, 48) * mult } : {}),
        },
      };
    }
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / 会心率+8〜16%、スキル後12s熟知+80〜160、月開花ダメ後4s会心ダメ+24〜48%(両方同時発動時は両方×1.5)",
};
