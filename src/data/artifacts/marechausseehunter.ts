import type { ArtifactSetDef } from "../../types/sim";

export const marechausseehunter: ArtifactSetDef = {
  id: "marechausseehunter",
  name: "ファントムハンター",
  enName: "Marechaussee Hunter",
  icon: "assets/artifacts/marechausseehunter.webp",
  twoPiece: {
    dmgBonus: {
      normal: 15,
      charged: 15,
    },
  },
  onHit: (ctx) => {
    // 本家仕様: 現在HP増減ごとに会心率+12%（5秒・最大3層=+36%）
    if (ctx.hasHpChange) {
      return { bonusStats: { cr: 36 } };
    }
    if (ctx.lastHpChangeAt >= 0 && ctx.time - ctx.lastHpChangeAt <= 5.0) {
      const stacks = Math.min(3, Math.max(1, ctx.damageTakenCount));
      return { bonusStats: { cr: 12 * stacks } };
    }
  },
  description:
    "2セット: 通常・重撃+15% / 4セット: HP増減時5秒間会心率+12%（最大3層=+36%）。",
};
