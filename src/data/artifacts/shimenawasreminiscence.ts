import type { ArtifactSetDef } from "../../types/sim";
import { isSkillAction } from "../weapons/utils";

export const shimenawasreminiscence: ArtifactSetDef = {
  id: "shimenawasreminiscence",
  name: "追憶のしめ縄",
  enName: "Shimenawa's Reminiscence",
  icon: "assets/artifacts/shimenawasreminiscence.webp",
  twoPiece: {
    atkPct: 18,
  },
  onAction: (ctx) => {
    if (!isSkillAction(ctx.combo)) return;
    // 本家仕様: 10秒間の効果中は再発動しない。発動時にエネルギー15消費して通常/重撃/落下+50%
    const buffEnd = (ctx.state.data.shimEnd as number | undefined) ?? -99;
    if (ctx.time < buffEnd) return;
    if (ctx.char.energyCost <= 0) return;
    ctx.state.data.shimEnd = ctx.time + 10;
    ctx.addFlatEnergy(-15, 0.1, `${ctx.char.name} 追憶のしめ縄 (-15)`);
    ctx.addBuff({
      id: "shimenawa",
      label: "追憶のしめ縄4 (通常/重撃/落下+50%)",
      target: "self",
      start: ctx.time,
      duration: 10,
      stats: {
        dmgBonus: { normal: 50, charged: 50, plunge: 50 },
      },
    });
  },
  description:
    "2セット: 攻撃力+18% / 4セット: スキル発動時エネルギー15消費で10秒間通常・重撃・落下+50%。",
};
