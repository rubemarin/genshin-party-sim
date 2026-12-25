import type { ArtifactSetDef } from "../../types/sim";
import { SELF_SHIELD_CHAR_IDS } from "../weapons/utils";

export const retracingbolide: ArtifactSetDef = {
  id: "retracingbolide",
  name: "逆飛びの流星",
  enName: "Retracing Bolide",
  icon: "assets/artifacts/retracingbolide.webp",
  twoPiece: {},
  onHit: (ctx) => {
    const shielded =
      ctx.hasSelfShield || ctx.partyChars.some((c) => SELF_SHIELD_CHAR_IDS.has(c.id));
    if (!shielded) return;
    return {
      bonusStats: {
        dmgBonus: {
          normal: 40,
          charged: 40,
        },
      },
    };
  },
  description:
    "2セット: シールド強化+35% / 4セット: シールド状態の時、通常攻撃・重撃ダメージ+40%。",
};
