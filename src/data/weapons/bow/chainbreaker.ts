import type { WeaponDef } from "../../../types/sim";
import { isNatlanCharId, rScale } from "../utils";

/**
 * チェーンブレイカー (Chain Breaker) ★4 弓
 * 公式仕様:
 * - チーム内にナタ出身のキャラクター、または装備者と元素タイプが異なるキャラクターが1名いる毎に、
 *   装備者の攻撃力+4.8/6.0/7.2/8.4/9.6%（自身含む全メンバーを判定）。
 * - 上記条件を満たすキャラクターが3名以上いる時、さらに装備者の元素熟知+24/30/36/42/48。
 */
export const chainbreaker: WeaponDef = {
  id: "chainbreaker",
  name: "チェーンブレイカー",
  enName: "Chain Breaker",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/chainbreaker.png",
  baseAtk: 565,
  subStat: { type: "atkPct", value: 27.56 },
  passiveStats: (r, ctx) => {
    const ids = ctx.partyCharIds ?? [];
    const els = ctx.partyElements ?? [];
    const len = Math.max(ids.length, els.length);
    let count = 0;
    for (let i = 0; i < len; i++) {
      const id = ids[i];
      const el = els[i];
      if ((el && el !== ctx.element) || isNatlanCharId(id)) {
        count++;
      }
    }
    if (count === 0) return {};
    return {
      atkPct: rScale(r, 4.8, 9.6) * count,
      ...(count >= 3 ? { em: rScale(r, 24, 48) } : {}),
    };
  },
  description:
    "★4 基礎攻撃力565 / サブ:攻撃力27.6%。ナタ出身または装備者と異元素のキャラ1名毎に攻撃力+4.8〜9.6%。3名以上で元素熟知+24〜48。",
};
