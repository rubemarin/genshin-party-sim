import type { ArtifactSetDef } from "../../types/sim";

export const gladiatorsfinale: ArtifactSetDef = {
  id: "gladiatorsfinale",
  name: "剣闘士のフィナーレ",
  enName: "Gladiator's Finale",
  icon: "assets/artifacts/gladiatorsfinale.webp",
  twoPiece: {
    atkPct: 18,
  },
  onHit: ({ weaponType }) => {
    if (
      weaponType === "sword" ||
      weaponType === "claymore" ||
      weaponType === "polearm"
    ) {
      return { bonusStats: { dmgBonus: { normal: 35 } } };
    }
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 片手剣・両手剣・長柄武器キャラ装備時、通常攻撃ダメージ+35%。",
};
