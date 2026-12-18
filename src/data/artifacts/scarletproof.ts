import type { ArtifactSetDef } from "../../types/sim";

export const scarletproof: ArtifactSetDef = {
  id: "scarletproof",
  name: "紅血の証",
  enName: "Scarlet Proof",
  icon: "assets/artifacts/scarletproof.webp",
  twoPiece: {
    atkPct: 18,
  },
  onHit: (ctx) => {
    // 本家仕様 (scarletproof.go): 星拡散反応発動後10秒間、装備者の会心率+16%・星拡散ダメ+40%
    if (ctx.isStellarSwirlEvent) {
      ctx.state.data.spEnd = ctx.time + 10;
    }
    const end = (ctx.state.data.spEnd as number | undefined) ?? -99;
    if (ctx.time <= end) {
      return {
        bonusStats: {
          cr: 16,
          stellarSwirlDmgBonus: 40,
        },
      };
    }
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 星拡散反応発動後10秒間、会心率+16%・星拡散ダメージ+40%。",
};
