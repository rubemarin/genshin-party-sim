import type { ArtifactSetDef } from "../../types/sim";
import { isInWindows, isSkillAction, pushWindow } from "../weapons/utils";

export const nighttimewhispersintheechoingwoods: ArtifactSetDef = {
  id: "nighttimewhispersintheechoingwoods",
  name: "残響の森で囁かれる夜話",
  enName: "Nighttime Whispers in the Echoing Woods",
  icon: "assets/artifacts/nighttimewhispersintheechoingwoods.png",
  twoPiece: {
    atkPct: 18,
  },
  onAction: (ctx) => {
    if (!isSkillAction(ctx.combo)) return;
    pushWindow(ctx.state.data, "nwSkillWindows", ctx.time, 10);
  },
  onHit: (ctx) => {
    if (!isInWindows(ctx.actionState.data, "nwSkillWindows", ctx.time)) {
      return;
    }
    // 結晶シールド下（実シールドまたは岩＋反応元素による結晶反応発生）なら+50%、そうでなければ+20%
    const hasCrystallizeShield =
      ctx.hasActiveShield ||
      ctx.reaction === "crystallize" ||
      ctx.transformative === "crystallize";
    return {
      bonusStats: {
        dmgBonus: { geo: hasCrystallizeShield ? 50 : 20 },
      },
    };
  },
  description:
    "2セット: 攻撃力+18% / 4セット: スキル発動後10秒間岩ダメ+20%、結晶シールド下でさらに+30%（計+50%）。",
};
