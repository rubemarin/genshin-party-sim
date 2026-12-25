import type { ArtifactSetDef } from "../../types/sim";

export const vourukashasglow: ArtifactSetDef = {
  id: "vourukashasglow",
  name: "花海甘露の光",
  enName: "Vourukasha's Glow",
  icon: "assets/artifacts/vourukashasglow.webp",
  twoPiece: {
    hpPct: 20,
  },
  fourPiece: {
    dmgBonus: {
      skill: 10,
      burst: 10,
    },
  },
  onHit: (ctx) => {
    if (!ctx.hasHpChange) return;
    // 被ダメ/自傷想定で平均3層 (+24%、基礎10%と合わせて+34%)
    return {
      bonusStats: {
        dmgBonus: {
          skill: 24,
          burst: 24,
        },
      },
    };
  },
  description:
    "2セット: HP+20% / 4セット: スキル・爆発ダメ+10%、被ダメージ後5秒間さらに+8%×最大5層（最大+50%）。",
};
