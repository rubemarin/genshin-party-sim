import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 花飾りの羽 (Flower-Wreathed Feathers) ★4 弓
 * 公式仕様 (kqmsim flowerwreathedfeathers.go):
 * - 滑翔時のスタミナ消費-15%。
 * - 狙い撃ち（重撃）中、0.5秒毎に重撃ダメージ+6/7.5/9/10.5/12%（最大6層=+36〜72%）。
 * - 狙い撃ち解除（または退場）から10秒後に効果クリア。
 */
export const flowerwreathedfeathers: WeaponDef = {
  id: "flowerwreathedfeathers",
  name: "花飾りの羽",
  enName: "Flower-Wreathed Feathers",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/flowerwreathedfeathers.png",
  baseAtk: 510,
  subStat: { type: "atkPct", value: 41.35 },
  onSwapOut: ({ state }) => {
    state.data.stacks = 0;
    state.data.lastAimAt = -99;
    state.data.lastTickAt = -99;
  },
  onHit: ({ time, isOnField, hit, refinement, state }) => {
    if (!isOnField || hit.category !== "charged") return;
    const lastAimAt = (state.data.lastAimAt as number | undefined) ?? -99;
    let stacks = (state.data.stacks as number | undefined) ?? 0;
    const lastTickAt = (state.data.lastTickAt as number | undefined) ?? -99;

    // 最後の重撃から10秒以上経過していればクリア
    if (time - lastAimAt > 10) {
      stacks = 0;
    }

    // 狙い撃ち開始時はチャージ時間相当で最低1層、以降は0.5秒毎に+1層（最大6層）
    if (stacks === 0) {
      stacks = 1;
      state.data.lastTickAt = time;
    } else if (time - lastTickAt >= 0.5) {
      const add = Math.floor((time - lastTickAt) / 0.5);
      stacks = Math.min(6, stacks + Math.max(1, add));
      state.data.lastTickAt = time;
    }

    state.data.stacks = stacks;
    state.data.lastAimAt = time;

    return {
      bonusStats: {
        dmgBonus: {
          charged: rScale(refinement, 6, 12) * stacks,
        },
      },
    };
  },
  description:
    "★4 基礎攻撃力510 / サブ:攻撃力41.4%。狙い撃ち(重撃)中0.5秒毎に重撃ダメ+6〜12%（最大6層=+36〜72%、狙い撃ち解除10秒後クリア）。",
};
