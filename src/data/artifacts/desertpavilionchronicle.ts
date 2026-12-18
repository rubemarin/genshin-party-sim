import type { ArtifactSetDef } from "../../types/sim";

export const desertpavilionchronicle: ArtifactSetDef = {
  id: "desertpavilionchronicle",
  name: "砂上の楼閣の史話",
  enName: "Desert Pavilion Chronicle",
  icon: "assets/artifacts/desertpavilionchronicle.webp",
  twoPiece: {
    dmgBonus: {
      anemo: 15,
    },
  },
  onHit: (ctx) => {
    if (ctx.hit.category === "charged") {
      ctx.state.data.dpcEnd = ctx.time + 15;
    }
    const end = (ctx.state.data.dpcEnd as number | undefined) ?? -99;
    if (ctx.time <= end) {
      return {
        bonusStats: {
          dmgBonus: { normal: 40, charged: 40, plunge: 40 },
        },
      };
    }
  },
  description:
    "2セット: 風ダメ+15% / 4セット: 重撃命中後15秒間、通常・重撃・落下ダメ+40%。",
};
