import type { ArtifactSetDef } from "../../types/sim";

export const disenchantmentindeepshadow: ArtifactSetDef = {
  id: "disenchantmentindeepshadow",
  name: "影に沈む幻",
  enName: "Disenchantment in Deep Shadow",
  icon: "assets/artifacts/disenchantmentindeepshadow.webp",
  twoPiece: {
    atkPct: 18,
  },
  fourPiece: {
    reactionDmgBonus: {
      superconduct: 80,
    },
    stellarConductDmgBonus: 40,
  },
  onHit: (ctx) => {
    // 本家仕様: 超電導または星電導の影響を受けている敵への攻撃時のみ会心率+16%
    if (ctx.hasSuperconductOrStellarConduct) {
      return { bonusStats: { cr: 16 } };
    }
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 超電導ダメ+80%・星電導ダメ+40%。超電導/星電導影響下の敵への会心率+16%。",
};
