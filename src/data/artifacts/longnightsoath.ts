import type { ArtifactSetDef } from "../../types/sim";
import { addIndependentStack, countActiveStacks } from "../weapons/utils";

export const longnightsoath: ArtifactSetDef = {
  id: "longnightsoath",
  name: "長き夜の誓い",
  enName: "Long Night's Oath",
  icon: "assets/artifacts/longnightsoath.png",
  twoPiece: {
    dmgBonus: {
      plunge: 25,
    },
  },
  onHit: (ctx) => {
    // 本家仕様: 落下命中で1層(1s CD)、重撃/スキル命中で各2層(1s CD)、独立6秒・最大5層×15%(+75%)
    const cat = ctx.hit.category;
    if (cat === "plunge") {
      const lastP = (ctx.state.data.lastPlunge as number | undefined) ?? -99;
      if (ctx.time - lastP >= 1.0) {
        ctx.state.data.lastPlunge = ctx.time;
        addIndependentStack(ctx.state.data, "lnoStacks", ctx.time, 6, 5);
      }
    } else if (cat === "charged") {
      const lastC = (ctx.state.data.lastCharged as number | undefined) ?? -99;
      if (ctx.time - lastC >= 1.0) {
        ctx.state.data.lastCharged = ctx.time;
        addIndependentStack(ctx.state.data, "lnoStacks", ctx.time, 6, 5);
        addIndependentStack(ctx.state.data, "lnoStacks", ctx.time, 6, 5);
      }
    } else if (cat === "skill") {
      const lastS = (ctx.state.data.lastSkill as number | undefined) ?? -99;
      if (ctx.time - lastS >= 1.0) {
        ctx.state.data.lastSkill = ctx.time;
        addIndependentStack(ctx.state.data, "lnoStacks", ctx.time, 6, 5);
        addIndependentStack(ctx.state.data, "lnoStacks", ctx.time, 6, 5);
      }
    }
    const stacks = countActiveStacks(ctx.state.data, "lnoStacks", ctx.time);
    if (stacks <= 0) return;
    return {
      bonusStats: {
        dmgBonus: { plunge: 15 * stacks },
      },
    };
  },
  description:
    "2セット: 落下ダメ+25% / 4セット: 落下・重撃・スキル命中で6秒間落下ダメ+15%/層（最大5層=+75%）。",
};
