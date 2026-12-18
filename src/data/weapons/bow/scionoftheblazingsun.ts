import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 烈日の後嗣 (Scion of the Blazing Sun) ★4 弓
 * 公式仕様:
 * - 重撃が敵に命中すると（10秒毎に1回）、攻撃力60/75/90/105/120%の物理ダメージを与える「陽炎の矢」を降らせ、
 *   命中した敵に10秒間「心灼」状態を付与する。
 * - 装備者の重撃が「心灼」状態の敵に与えるダメージ+28/35/42/49/56%。
 */
export const scionoftheblazingsun: WeaponDef = {
  id: "scionoftheblazingsun",
  name: "烈日の後嗣",
  enName: "Scion of the Blazing Sun",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/scionoftheblazingsun.png",
  baseAtk: 565,
  subStat: { type: "cr", value: 18.38 },
  onHit: ({ time, isOnField, hit, refinement, state }) => {
    if (!isOnField || hit.category !== "charged") return;
    const heartsearerEnd = (state.data.heartsearerEnd as number | undefined) ?? -1;
    const hasHeartsearer = time <= heartsearerEnd;
    const cdReadyAt = (state.data.cdReadyAt as number | undefined) ?? -99;

    const bonusStats = hasHeartsearer
      ? { dmgBonus: { charged: rScale(refinement, 28, 56) } }
      : undefined;

    let procHit:
      | {
          label: string;
          element: "physical";
          category: "reaction";
          multiplier: number;
          scaleStat: "atk";
          icdGroup: "none";
          gauge: 0;
        }
      | undefined;

    if (time >= cdReadyAt) {
      state.data.cdReadyAt = time + 10;
      state.data.heartsearerEnd = time + 10;
      procHit = {
        label: "烈日の後嗣 陽炎の矢",
        element: "physical",
        category: "reaction",
        multiplier: rScale(refinement, 0.6, 1.2),
        scaleStat: "atk",
        icdGroup: "none",
        gauge: 0,
      };
    }

    if (!bonusStats && !procHit) return;
    return { bonusStats, procHit };
  },
  description:
    "★4 基礎攻撃力565 / サブ:会心率18.4%。重撃命中時(CD10秒)に攻撃力60〜120%の物理追撃を発生させ10秒間「心灼」付与。心灼状態の敵への重撃ダメ+28〜56%。",
};
