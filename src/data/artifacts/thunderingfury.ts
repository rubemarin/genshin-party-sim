import type { ArtifactSetDef } from "../../types/sim";

export const thunderingfury: ArtifactSetDef = {
  id: "thunderingfury",
  name: "雷のような怒り",
  enName: "Thundering Fury",
  icon: "assets/artifacts/thunderingfury.png",
  twoPiece: {
    dmgBonus: {
      electro: 15,
    },
  },
  fourPiece: {
    reactionDmgBonus: {
      aggravate: 20,
      overload: 40,
      electroCharged: 40,
      hyperbloom: 40,
      lunarCharged: 20,
    },
  },
  description:
    "2セット: 雷ダメ+15% / 4セット: 過負荷・感電・超開花+40%、超激化・月感電+20%＆スキルCT短縮。",
};
