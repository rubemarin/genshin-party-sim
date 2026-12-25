import type { ArtifactSetDef } from "../../types/sim";
import { addIndependentStack } from "../weapons/utils";

export const paleflame: ArtifactSetDef = {
  id: "paleflame",
  name: "蒼白の炎",
  enName: "Pale Flame",
  icon: "assets/artifacts/paleflame.webp",
  twoPiece: {
    dmgBonus: {
      physical: 25,
    },
  },
  onHit: (ctx) => {
    if (ctx.hit.category === "skill") {
      addIndependentStack(ctx.state.data, "pf", ctx.time, 7.0, 2);
    }
    const list = ((ctx.state.data.pf as number[] | undefined) ?? []).filter(
      (exp) => exp >= ctx.time - 1e-6,
    );
    const stacks = list.length;
    if (stacks <= 0) return;
    return {
      bonusStats: {
        atkPct: stacks * 9,
        dmgBonus: stacks >= 2 ? { physical: 25 } : {},
      },
    };
  },
  description:
    "2セット: 物理ダメ+25% / 4セット: スキル命中後7秒間ATK+9%（最大2層、2層時さらに物理ダメ+25%・合計物理+50%/ATK+18%）。",
};
