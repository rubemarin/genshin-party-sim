import type { ArtifactSetDef } from "../../types/sim";

export const heartofthefurnace: ArtifactSetDef = {
  id: "heartofthefurnace",
  name: "炉炎溶錬の心",
  enName: "Heart of the Furnace",
  icon: "assets/artifacts/heartofthefurnace.webp",
  twoPiece: {
    atkPct: 18,
  },
  onHit: (ctx) => {
    // 本家仕様 (heartofthefurnace.go): 星反応発動または星反応ダメージ命中時(待機中可)12秒間、
    // 装備者ATK+12% ＆ チーム全員の星反応ダメ+50%（非重複）
    if (!ctx.isStellarEvent) return;
    ctx.addDynamicBuff({
      id: "heartofthefurnace-atk",
      label: "炉炎溶錬の心4 (攻撃力+12%)",
      target: "self",
      start: ctx.time,
      duration: 12,
      stats: { atkPct: 12 },
    });
    ctx.addDynamicBuff({
      id: "heartofthefurnace-stellar",
      label: "炉炎溶錬の心4 (チーム星反応ダメ+50%)",
      target: "party",
      start: ctx.time,
      duration: 12,
      stats: { stellarDmgBonus: 50 },
    });
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 星反応発動または星反応ダメ命中時12秒間、攻撃力+12%・チーム星反応ダメ+50%。",
};
