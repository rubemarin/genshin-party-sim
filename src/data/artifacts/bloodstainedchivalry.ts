import type { ArtifactSetDef } from "../../types/sim";

export const bloodstainedchivalry: ArtifactSetDef = {
  id: "bloodstainedchivalry",
  name: "血染めの騎士道",
  enName: "Bloodstained Chivalry",
  icon: "assets/artifacts/bloodstainedchivalry.webp",
  twoPiece: {
    dmgBonus: {
      physical: 25,
    },
  },
  description:
    "2セット: 物理ダメ+25% / 4セット: 敵を倒した後10秒間、重撃スタミナ消費0＆重撃ダメ+50%（単体ボスでは2セット効果のみ）。",
};
