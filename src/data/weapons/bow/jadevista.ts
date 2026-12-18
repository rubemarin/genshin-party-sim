import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 千鈞懸黎 (Jade Vista) ★4 弓
 * 公式仕様:
 * - 装備者以外のチーム内キャラクター（最大3名）について:
 *   - 装備者と同じ元素タイプ1名につき、装備者の元素熟知+64/80/96/112/128。
 *   - 装備者と異なる元素タイプ1名につき、装備者の攻撃力+12/15/18/21/24%。
 */
export const jadevista: WeaponDef = {
  id: "jadevista",
  name: "千鈞懸黎",
  enName: "Jade Vista",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/jadevista.webp",
  baseAtk: 510,
  subStat: { type: "cr", value: 27.56 },
  passiveStats: (r, ctx) => {
    const els = ctx.partyElements ?? [];
    let sameTotal = 0;
    let diffTotal = 0;
    for (const el of els) {
      if (el === ctx.element) sameTotal++;
      else diffTotal++;
    }
    // 装備者自身を1名分差し引く
    const sameOther = Math.max(0, sameTotal - 1);
    const diffOther = Math.max(0, diffTotal);
    return {
      ...(sameOther > 0 ? { em: rScale(r, 64, 128) * sameOther } : {}),
      ...(diffOther > 0 ? { atkPct: rScale(r, 12, 24) * diffOther } : {}),
    };
  },
  description:
    "★4 基礎攻撃力510 / サブ:会心率27.6%。自身以外の同元素1名につき元素熟知+64〜128、異元素1名につき攻撃力+12〜24%。",
};
