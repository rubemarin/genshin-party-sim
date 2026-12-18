import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 始まりの大魔術 (The First Great Magic) ★5 弓
 * 公式仕様:
 * - 常時: 重撃ダメージ+16/20/24/28/32%。
 * - チーム内の装備者と同じ元素タイプのキャラクター（自身含む）1/2/3名以上につき、
 *   「トリック」1/2/3層を獲得し、攻撃力+16/32/48%（R1）〜 +32/64/96%（R5）。
 */
export const thefirstgreatmagic: WeaponDef = {
  id: "thefirstgreatmagic",
  name: "始まりの大魔術",
  enName: "The First Great Magic",
  category: "bow",
  rarity: 5,
  icon: "assets/weapons/thefirstgreatmagic.webp",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  passiveStats: (r, ctx) => {
    const els = ctx.partyElements ?? [ctx.element];
    const sameCount = Math.min(3, Math.max(1, els.filter((el) => el === ctx.element).length));
    return {
      dmgBonus: { charged: rScale(r, 16, 32) },
      atkPct: rScale(r, 16, 32) * sameCount,
    };
  },
  description:
    "★5 基礎攻撃力608 / サブ:会心ダメ66.2%。重撃ダメ+16〜32%。自身含む同元素1/2/3名で攻撃力+16/32/48%（R1）〜+32/64/96%（R5）。",
};
