import type { ArtifactSetDef } from "../../types/sim";

export const tenacityofthemillelith: ArtifactSetDef = {
  id: "tenacityofthemillelith",
  name: "千岩牢固",
  enName: "Tenacity of the Millelith",
  icon: "assets/artifacts/tenacityofthemillelith.webp",
  twoPiece: {
    hpPct: 20,
  },
  onHit: (ctx) => {
    // 元素スキル命中時（待機中でも発動可・3秒間チーム攻撃力+20%）
    if (ctx.hit.category !== "skill") return;
    const lastProc = (ctx.state.data.lastProc as number | undefined) ?? -99;
    if (ctx.time - lastProc < 0.5) return; // 0.5秒CD
    ctx.state.data.lastProc = ctx.time;
    ctx.addDynamicBuff({
      id: "tenacityofthemillelith",
      label: "千岩牢固4 (チーム攻撃力+20%)",
      target: "party",
      start: ctx.time,
      duration: 3,
      stats: { atkPct: 20 },
    });
  },
  description:
    "2セット: HP+20% / 4セット: 元素スキル命中時3秒間、チーム攻撃力+20%（待機中も発動可・0.5秒CD）。",
};
