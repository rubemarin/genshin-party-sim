import type { ArtifactSetDef } from "../../types/sim";

export const deepwoodmemories: ArtifactSetDef = {
  id: "deepwoodmemories",
  name: "深林の記憶",
  enName: "Deepwood Memories",
  icon: "assets/artifacts/deepwoodmemories.webp",
  twoPiece: {
    dmgBonus: {
      dendro: 15,
    },
  },
  onHit: (ctx) => {
    if (ctx.hit.category !== "skill" && ctx.hit.category !== "burst") return;
    ctx.addDynamicBuff({
      id: "deepwoodmemories",
      label: "深林4 (草耐性-30%)",
      target: "party",
      start: ctx.time,
      duration: 8,
      stats: { resShred: { dendro: 30 } },
    });
  },
  description:
    "2セット: 草ダメ+15% / 4セット: スキル・爆発命中で敵の草耐性-30%（8秒・待機中も発動可）。",
};
