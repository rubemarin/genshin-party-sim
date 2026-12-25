import type { ArtifactSetDef } from "../../types/sim";
import { isSkillAction } from "../weapons/utils";

export const heartofdepth: ArtifactSetDef = {
  id: "heartofdepth",
  name: "沈淪の心",
  enName: "Heart of Depth",
  icon: "assets/artifacts/heartofdepth.webp",
  twoPiece: {
    dmgBonus: {
      hydro: 15,
    },
  },
  onAction: (ctx) => {
    if (!isSkillAction(ctx.combo)) return;
    ctx.addBuff({
      id: "heartofdepth",
      label: "沈淪の心4 (通常・重撃ダメ+30%)",
      target: "self",
      start: ctx.time,
      duration: 15,
      stats: { dmgBonus: { normal: 30, charged: 30 } },
    });
  },
  description:
    "2セット: 水元素ダメ+15% / 4セット: 元素スキル発動後15秒間、通常攻撃・重撃ダメージ+30%。",
};
