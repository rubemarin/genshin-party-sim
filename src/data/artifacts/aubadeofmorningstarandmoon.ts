import type { ArtifactSetDef } from "../../types/sim";

export const aubadeofmorningstarandmoon: ArtifactSetDef = {
  id: "aubadeofmorningstarandmoon",
  name: "暁の星と月の歌",
  enName: "Aubade of Morningstar and Moon",
  icon: "assets/artifacts/aubadeofmorningstarandmoon.png",
  twoPiece: {
    em: 80,
  },
  onHit: (ctx) => {
    // 本家仕様 (aubade.go): 待機中（または出場3秒以内）に月反応ダメ+20%、月兆満照(2人以上)でさらに+40%（計+60%）
    if (ctx.isOnField && ctx.currentStaySeconds > 3.0) return;
    const bonus = ctx.moonsignCount >= 2 ? 60 : 20;
    return {
      bonusStats: {
        reactionDmgBonus: {
          lunarBloom: bonus,
          lunarCharged: bonus,
          lunarCrystallize: bonus,
        },
      },
    };
  },
  description:
    "2セット: 熟知+80 / 4セット: 待機中（出場3秒以内）月反応ダメ+20%、月兆・満照でさらに+40%（計+60%）。",
};
