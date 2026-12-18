import type { ArtifactSetDef } from "../../types/sim";

export const fragmentofharmonicwhimsy: ArtifactSetDef = {
  id: "fragmentofharmonicwhimsy",
  name: "諧律奇想の断章",
  enName: "Fragment of Harmonic Whimsy",
  icon: "assets/artifacts/fragmentofharmonicwhimsy.png",
  twoPiece: {
    atkPct: 18,
  },
  passiveStats: (ctx) => {
    if (!ctx.hasBondOfLife) return {};
    return {
      dmgBonus: { all: 54 },
    };
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 命の契約増減時6秒間ダメ+18%（最大3層=+54%）。",
};
