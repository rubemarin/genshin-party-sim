import type { ArtifactSetDef } from "../../types/sim";

export const emblemofseveredfate: ArtifactSetDef = {
  id: "emblemofseveredfate",
  name: "絶縁の旗印",
  enName: "Emblem of Severed Fate",
  icon: "assets/artifacts/emblemofseveredfate.webp",
  twoPiece: {
    er: 20,
  },
  convertStats: (stats) => ({
    dmgBonus: {
      burst: Math.min(75, stats.er * 0.25),
    },
  }),
  description:
    "2セット: チャージ効率+20% / 4セット: チャージ効率の25%分、元素爆発ダメアップ（最大75%）。",
};
