import type { ArtifactSetDef } from "../../types/sim";

export const blizzardstrayer: ArtifactSetDef = {
  id: "blizzardstrayer",
  name: "氷風を彷徨う勇士",
  enName: "Blizzard Strayer",
  icon: "assets/artifacts/blizzardstrayer.webp",
  twoPiece: {
    dmgBonus: {
      cryo: 15,
    },
  },
  onHit: (ctx) => {
    if (ctx.isFrozen) {
      return { bonusStats: { cr: 40 } };
    }
    if (ctx.hasPreAura("cryo")) {
      return { bonusStats: { cr: 20 } };
    }
  },
  description:
    "2セット: 氷ダメ+15% / 4セット: 氷付着敵への会心率+20%、凍結状態の敵にはさらに+20%（計+40%）。",
};
