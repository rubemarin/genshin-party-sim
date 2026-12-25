import type { ArtifactSetDef } from "../../types/sim";

export const huskofopulentdreams: ArtifactSetDef = {
  id: "huskofopulentdreams",
  name: "華館夢醒形骸記",
  enName: "Husk of Opulent Dreams",
  icon: "assets/artifacts/huskofopulentdreams.webp",
  twoPiece: {
    defPct: 30,
  },
  fourPiece: {
    // 実戦では控え開始または岩攻撃で速やかに4層維持
    defPct: 24,
    dmgBonus: {
      geo: 24,
    },
  },
  description:
    "2セット: 防御力+30% / 4セット: 「問答」最大4層（1層毎防御+6%・岩ダメ+6% → 最大防御+24%・岩ダメ+24%）。",
};
