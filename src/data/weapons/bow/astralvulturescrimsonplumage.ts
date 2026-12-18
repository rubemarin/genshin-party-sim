import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 星鷲の紅き羽 (Astral Vulture's Crimson Plumage) ★5 弓
 * 公式仕様:
 * - 装備者が出場中に拡散反応（星拡散含む）を起こした後12秒間、攻撃力+24/30/36/42/48%。
 * - チーム内に装備者と元素タイプが異なるキャラクターが1名/2名以上いる時:
 *   - 1名: 重撃ダメ+20/25/30/35/40%、元素爆発ダメ+10/12.5/15/17.5/20%。
 *   - 2名以上: 重撃ダメ+48/60/72/84/96%、元素爆発ダメ+24/30/36/42/48%。
 */
export const astralvulturescrimsonplumage: WeaponDef = {
  id: "astralvulturescrimsonplumage",
  name: "星鷲の紅き羽",
  enName: "Astral Vulture's Crimson Plumage",
  category: "bow",
  rarity: 5,
  icon: "assets/weapons/astralvulturescrimsonplumage.png",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  passiveStats: (r, ctx) => {
    const els = ctx.partyElements ?? [];
    const diffCount = els.filter((el) => el !== ctx.element).length;
    if (diffCount >= 2) {
      return {
        dmgBonus: {
          charged: rScale(r, 48, 96),
          burst: rScale(r, 24, 48),
        },
      };
    }
    if (diffCount === 1) {
      return {
        dmgBonus: {
          charged: rScale(r, 20, 40),
          burst: rScale(r, 10, 20),
        },
      };
    }
    return {};
  },
  onHit: ({ time, isOnField, reaction, isStellarSwirlEvent, refinement, addDynamicBuff }) => {
    if (!isOnField) return;
    if (reaction !== "swirl" && !isStellarSwirlEvent) return;
    const atkPct = rScale(refinement, 24, 48);
    addDynamicBuff({
      id: "astralvulture-swirl",
      label: `星鷲の紅き羽 拡散後(攻撃力+${atkPct.toFixed(0)}%)`,
      target: "self",
      start: time,
      duration: 12,
      stats: { atkPct },
    });
  },
  description:
    "★5 基礎攻撃力608 / サブ:会心ダメ66.2%。拡散反応後12秒間攻撃力+24〜48%。異元素1名で重撃+20〜40%・爆発+10〜20%、2名以上で重撃+48〜96%・爆発+24〜48%。",
};
