import type { ArtifactSetDef } from "../../types/sim";

export const lavawalker: ArtifactSetDef = {
  id: "lavawalker",
  name: "烈火を渡る賢者",
  enName: "Lavawalker",
  icon: "assets/artifacts/lavawalker.webp",
  twoPiece: {},
  onHit: (ctx) => {
    if (!ctx.hasAura("pyro")) return;
    return {
      bonusStats: {
        dmgBonus: {
          all: 35,
        },
      },
    };
  },
  description:
    "2セット: 炎元素耐性+40% / 4セット: 炎元素の影響を受けた敵に対するダメージ+35%。",
};
