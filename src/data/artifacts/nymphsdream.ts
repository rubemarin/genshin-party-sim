import type { ArtifactSetDef } from "../../types/sim";

export const nymphsdream: ArtifactSetDef = {
  id: "nymphsdream",
  name: "水仙の夢",
  enName: "Nymph's Dream",
  icon: "assets/artifacts/nymphsdream.webp",
  twoPiece: {
    dmgBonus: {
      hydro: 15,
    },
  },
  onHit: (ctx) => {
    const cat = ctx.hit.category;
    if (
      cat === "normal" ||
      cat === "charged" ||
      cat === "plunge" ||
      cat === "skill" ||
      cat === "burst"
    ) {
      const map = (ctx.state.data.ends as Record<string, number> | undefined) ?? {};
      map[cat] = ctx.time + 8.0;
      ctx.state.data.ends = map;
    }
    const map = (ctx.state.data.ends as Record<string, number> | undefined) ?? {};
    const stacks = Math.min(
      3,
      Object.values(map).filter((exp) => exp >= ctx.time - 1e-6).length,
    );
    if (stacks <= 0) return;
    const atkTable = [0, 7, 16, 25];
    const hydroTable = [0, 4, 9, 15];
    return {
      bonusStats: {
        atkPct: atkTable[stacks],
        dmgBonus: { hydro: hydroTable[stacks] },
      },
    };
  },
  description:
    "2セット: 水元素ダメ+15% / 4セット: 通常・重撃・落下・スキル・爆発命中毎に8秒間「鏡中の水仙」獲得（1/2/3層でATK+7/16/25%・水ダメ+4/9/15%）。",
};
