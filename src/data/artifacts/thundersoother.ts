import type { ArtifactSetDef } from "../../types/sim";

export const thundersoother: ArtifactSetDef = {
  id: "thundersoother",
  name: "雷を鎮める尊者",
  enName: "Thundersoother",
  icon: "assets/artifacts/thundersoother.webp",
  twoPiece: {},
  onHit: (ctx) => {
    if (!ctx.hasAura("electro")) return;
    return {
      bonusStats: {
        dmgBonus: {
          all: 35,
        },
      },
    };
  },
  description:
    "2セット: 雷元素耐性+40% / 4セット: 雷元素の影響を受けた敵に対するダメージ+35%。",
};
