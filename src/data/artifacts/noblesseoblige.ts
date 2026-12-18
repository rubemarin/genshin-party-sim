import type { ArtifactSetDef } from "../../types/sim";
import { isBurstAction } from "../weapons/utils";

export const noblesseoblige: ArtifactSetDef = {
  id: "noblesseoblige",
  name: "旧貴族のしつけ",
  enName: "Noblesse Oblige",
  icon: "assets/artifacts/noblesseoblige.webp",
  twoPiece: {
    dmgBonus: {
      burst: 20,
    },
  },
  onAction: (ctx) => {
    if (!isBurstAction(ctx.combo)) return;
    ctx.addBuff({
      id: "noblesseoblige",
      label: "旧貴族4 (チーム攻撃力+20%)",
      target: "party",
      start: ctx.time + 0.2,
      duration: 12,
      stats: { atkPct: 20 },
    });
  },
  description:
    "2セット: 爆発ダメ+20% / 4セット: 爆発後12秒間、チーム攻撃力+20%（重複不可）。",
};
