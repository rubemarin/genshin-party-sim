import type { ArtifactSetDef } from "../../types/sim";

export const goldentroupe: ArtifactSetDef = {
  id: "goldentroupe",
  name: "黄金の劇団",
  enName: "Golden Troupe",
  icon: "assets/artifacts/goldentroupe.webp",
  twoPiece: {
    dmgBonus: {
      skill: 20,
    },
  },
  fourPiece: {
    dmgBonus: {
      skill: 25,
    },
  },
  onHit: (ctx) => {
    // 本家仕様: 待機中さらにスキルダメ+25%（登場後2秒間は維持、2秒超で解除）
    if (!ctx.isOnField || ctx.currentStaySeconds <= 2.0) {
      return {
        bonusStats: {
          dmgBonus: { skill: 25 },
        },
      };
    }
  },
  description:
    "2セット: スキルダメ+20% / 4セット: スキルダメ+25%、待機中（または出場2秒以内）さらに+25%（計+70%）。",
};
