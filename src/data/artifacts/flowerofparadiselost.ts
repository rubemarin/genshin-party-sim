import type { ArtifactSetDef } from "../../types/sim";
import { addIndependentStack, countActiveStacks } from "../weapons/utils";

export const flowerofparadiselost: ArtifactSetDef = {
  id: "flowerofparadiselost",
  name: "楽園の絶花",
  enName: "Flower of Paradise Lost",
  icon: "assets/artifacts/flowerofparadiselost.png",
  twoPiece: {
    em: 80,
  },
  fourPiece: {
    reactionDmgBonus: {
      bloom: 40,
      hyperbloom: 40,
      burgeon: 40,
    },
  },
  onHit: (ctx) => {
    const isBloomFamily =
      ctx.reaction === "bloom" ||
      ctx.reaction === "hyperbloom" ||
      ctx.reaction === "burgeon" ||
      ctx.transformative === "bloom" ||
      ctx.transformative === "hyperbloom" ||
      ctx.transformative === "burgeon" ||
      ctx.isLunarBloomEvent;
    let stacks = countActiveStacks(ctx.state.data, "foplStacks", ctx.time);
    if (isBloomFamily) {
      const lastGain = (ctx.state.data.lastGain as number | undefined) ?? -99;
      if (ctx.time - lastGain >= 1.0) {
        ctx.state.data.lastGain = ctx.time;
        stacks = addIndependentStack(ctx.state.data, "foplStacks", ctx.time, 10, 4);
      }
    }
    if (stacks <= 0) return;
    const bonus = stacks * 10;
    return {
      bonusStats: {
        reactionDmgBonus: {
          bloom: bonus,
          hyperbloom: bonus,
          burgeon: bonus,
        },
      },
    };
  },
  description:
    "2セット: 熟知+80 / 4セット: 開花・超開花・烈開花+40%、反応発動ごとにさらに+10%（10秒・最大4層・計+80%）。",
};
