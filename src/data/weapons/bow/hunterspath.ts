import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 狩人の道 (Hunter's Path) ★5 弓
 * 公式仕様:
 * - 常時: 全元素ダメージ+12/15/18/21/24%。
 * - 重撃が敵に命中すると（12秒毎に1回）、「エンドレスハント」を10秒間（最大12回消費）獲得:
 *   重撃ダメージが装備者の元素熟知の160/200/240/280/320%分アップ（実数ダメージ加算）。
 */
export const hunterspath: WeaponDef = {
  id: "hunterspath",
  name: "狩人の道",
  enName: "Hunter's Path",
  category: "bow",
  rarity: 5,
  icon: "assets/weapons/hunterspath.webp",
  baseAtk: 542,
  subStat: { type: "cr", value: 44.1 },
  passiveStats: (r) => {
    const elem = rScale(r, 12, 24);
    return {
      dmgBonus: {
        pyro: elem,
        hydro: elem,
        electro: elem,
        cryo: elem,
        dendro: elem,
        anemo: elem,
        geo: elem,
      },
    };
  },
  onHit: ({ time, hit, stats, refinement, state }) => {
    if (hit.category !== "charged") return;
    const cdReadyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    let endAt = (state.data.endAt as number | undefined) ?? -1;
    let stacks = (state.data.stacks as number | undefined) ?? 0;

    if (time > endAt) {
      stacks = 0;
    }

    // 12秒CDが上がっていればエンドレスハント獲得（本家同様、トリガーとなった重撃自体にも即適用）
    if (time >= cdReadyAt) {
      state.data.cdReadyAt = time + 12;
      endAt = time + 10;
      stacks = 12;
      state.data.endAt = endAt;
      state.data.stacks = stacks;
    }

    if (time <= endAt && stacks > 0) {
      state.data.stacks = stacks - 1;
      const emRatio = rScale(refinement, 1.6, 3.2);
      const flatAdd = Math.max(0, stats.em) * emRatio;
      if (flatAdd > 0) {
        return {
          bonusStats: {
            flatDmg: { charged: flatAdd },
          },
        };
      }
    }
  },
  description:
    "★5 基礎攻撃力542 / サブ:会心率44.1%。全元素ダメ+12〜24%。重撃命中時(CD12秒)、10秒・最大12回の重撃に元素熟知の160〜320%を実数ダメージ加算。",
};
