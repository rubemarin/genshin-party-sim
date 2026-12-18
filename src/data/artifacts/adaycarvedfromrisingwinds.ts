import type { ArtifactSetDef } from "../../types/sim";

export const adaycarvedfromrisingwinds: ArtifactSetDef = {
  id: "adaycarvedfromrisingwinds",
  name: "風立ちの日",
  enName: "A Day Carved From Rising Winds",
  icon: "assets/artifacts/adaycarvedfromrisingwinds.webp",
  twoPiece: {
    atkPct: 18,
  },
  onHit: (ctx) => {
    // 本家仕様: 通常・重撃・スキル・爆発命中時(待機中可)6秒間ATK+25%、魔導キャラのみ追加CR+20%
    const cat = ctx.hit.category;
    if (
      cat === "normal" ||
      cat === "charged" ||
      cat === "skill" ||
      cat === "burst"
    ) {
      ctx.state.data.windsEnd = ctx.time + 6;
    }
    const end = (ctx.state.data.windsEnd as number | undefined) ?? -99;
    if (ctx.time <= end) {
      return {
        bonusStats: {
          atkPct: 25,
          ...(ctx.isHexereiChar ? { cr: 20 } : {}),
        },
      };
    }
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 攻撃命中で6秒間攻撃力+25%、魔導キャラ装備時はさらに会心率+20%。",
};
