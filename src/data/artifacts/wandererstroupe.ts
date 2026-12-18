import type { ArtifactSetDef } from "../../types/sim";

export const wandererstroupe: ArtifactSetDef = {
  id: "wandererstroupe",
  name: "大地を流浪する楽団",
  enName: "Wanderer's Troupe",
  icon: "assets/artifacts/wandererstroupe.webp",
  twoPiece: {
    em: 80,
  },
  passiveStats: (ctx) => {
    if (ctx.weaponType !== "catalyst" && ctx.weaponType !== "bow") return {};
    return {
      dmgBonus: { charged: 35 },
    };
  },
  description:
    "2セット: 熟知+80 / 4セット: 法器・弓キャラの重撃ダメ+35%。",
};
