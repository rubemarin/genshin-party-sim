import type { ArtifactSetDef } from "../../types/sim";
import { isSkillAction, pushWindow, type TimeWindow } from "../weapons/utils";

export const crimsonwitchofflames: ArtifactSetDef = {
  id: "crimsonwitchofflames",
  name: "燃え盛る炎の魔女",
  enName: "Crimson Witch of Flames",
  icon: "assets/artifacts/crimsonwitchofflames.png",
  twoPiece: {
    dmgBonus: {
      pyro: 15,
    },
  },
  fourPiece: {
    reactionDmgBonus: {
      vaporize: 15,
      melt: 15,
      overload: 40,
      burning: 40,
      burgeon: 40,
    },
  },
  onAction: (ctx) => {
    if (!isSkillAction(ctx.combo)) return;
    pushWindow(ctx.state.data, "cwSkillWindows", ctx.time, 10);
  },
  onHit: (ctx) => {
    const windows = ctx.actionState.data.cwSkillWindows as
      | TimeWindow[]
      | undefined;
    if (!windows || windows.length === 0) return;
    let activeCount = 0;
    for (const [s, e] of windows) {
      if (ctx.time >= s && ctx.time <= e) activeCount++;
    }
    const stacks = Math.min(3, activeCount);
    if (stacks <= 0) return;
    return {
      bonusStats: {
        dmgBonus: { pyro: 7.5 * stacks },
      },
    };
  },
  description:
    "2セット: 炎ダメ+15% / 4セット: 過負荷・燃焼・烈開花+40%、蒸発・溶解+15%、スキル発動後10秒間炎ダメ+7.5%（最大3層）。",
};
