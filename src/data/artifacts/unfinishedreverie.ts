import type { ArtifactSetDef } from "../../types/sim";

export const unfinishedreverie: ArtifactSetDef = {
  id: "unfinishedreverie",
  name: "遂げられなかった想い",
  enName: "Unfinished Reverie",
  icon: "assets/artifacts/unfinishedreverie.png",
  twoPiece: {
    atkPct: 18,
  },
  onHit: (ctx) => {
    if (ctx.isBurning) {
      ctx.state.data.lastBurnAt = ctx.time;
    }
    const lastBurnAt = (ctx.state.data.lastBurnAt as number | undefined) ?? -99;
    // 燃焼状態の敵がいる間、または直近6秒以内に燃焼が存在すれば最大+50%
    if (ctx.isBurning || ctx.time - lastBurnAt <= 6.0) {
      return {
        bonusStats: {
          dmgBonus: { all: 50 },
        },
      };
    }
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 燃焼状態の敵がいると与ダメ最大+50%。",
};
