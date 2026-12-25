import type { ArtifactSetDef } from "../../types/sim";
import { isBurstAction } from "../weapons/utils";

export const vermillionhereafter: ArtifactSetDef = {
  id: "vermillionhereafter",
  name: "辰砂往生録",
  enName: "Vermillion Hereafter",
  icon: "assets/artifacts/vermillionhereafter.webp",
  twoPiece: {
    atkPct: 18,
  },
  onAction: (ctx) => {
    if (!isBurstAction(ctx.combo)) return;
    ctx.state.data.burstStart = ctx.time;
    ctx.state.data.burstEnd = ctx.time + 16.0;
    ctx.addBuff({
      id: "vermillion-base",
      label: "辰砂往生録4 (爆発後ATK+8%)",
      target: "self",
      start: ctx.time,
      duration: 16,
      stats: { atkPct: 8 },
    });
  },
  onHit: (ctx) => {
    const start = (ctx.state.data.burstStart as number | undefined) ?? -99;
    const end = (ctx.state.data.burstEnd as number | undefined) ?? -99;
    if (ctx.time < start - 1e-6 || ctx.time > end + 1e-6) return;
    if (!ctx.hasHpChange) return;
    // HP減少毎0.8sに1層 (最大4層=+40%、基礎+8%と合わせて最大+48%)
    const stacks = Math.min(4, Math.floor((ctx.time - start) / 1.0) + 1);
    return {
      bonusStats: {
        atkPct: stacks * 10,
      },
    };
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 爆発後16秒間ATK+8%、HP減少毎にさらにATK+10%（最大4層・合計ATK+48%）。",
};
