import type { ArtifactSetDef } from "../../types/sim";

export const silkenmoonsserenade: ArtifactSetDef = {
  id: "silkenmoonsserenade",
  name: "月を紡ぐ夜の歌",
  enName: "Silken Moon's Serenade",
  icon: "assets/artifacts/silkenmoonsserenade.png",
  twoPiece: {
    er: 20,
  },
  onHit: (ctx) => {
    // 本家仕様 (silkenmoonsserenade.go): 月兆0人では発動しない。元素ダメ命中(待機中可)で8秒間、
    // チーム熟知+60(初照)/+120(満照) ＆ チーム月反応ダメ+10%
    if (ctx.moonsignCount <= 0) return;
    if (ctx.hit.element === "physical") return;

    const emBonus = ctx.moonsignCount >= 2 ? 120 : 60;
    const tierLabel = ctx.moonsignCount >= 2 ? "満照" : "初照";
    ctx.addDynamicBuff({
      id: "gleaming-moon-devotion",
      label: `月を紡ぐ夜の歌4 (${tierLabel}: チーム熟知+${emBonus} & 月反応+10%)`,
      target: "party",
      start: ctx.time,
      duration: 8,
      stats: {
        em: emBonus,
        reactionDmgBonus: {
          lunarBloom: 10,
          lunarCharged: 10,
          lunarCrystallize: 10,
        },
      },
    });
  },
  description:
    "2セット: チャージ+20% / 4セット: 元素ダメ命中で8秒間、月兆に応じチーム熟知+60/120＆チーム月反応ダメ+10%（月兆0人は未発動）。",
};
