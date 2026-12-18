import type { ArtifactSetDef } from "../../types/sim";

export const nightoftheskysunveiling: ArtifactSetDef = {
  id: "nightoftheskysunveiling",
  name: "天穹の顕現せし夜",
  enName: "Night of the Sky's Unveiling",
  icon: "assets/artifacts/nightoftheskysunveiling.png",
  twoPiece: {
    em: 80,
  },
  onPartyHit: (ctx) => {
    // 本家仕様: チームが月反応を起こした時、装備者が出場中なら4秒間「月輝明光・蓄念」獲得
    // 月兆 初照(1人)=CR+15% / 満照(2人以上)=CR+30% / 0人=CR+0%
    // さらにチーム全員の月反応ダメ+10%（同効果重複不可）
    const isLunar =
      ctx.isLunarBloom || ctx.isLunarCharged || ctx.isLunarCrystallize;
    if (!isLunar || !ctx.isOwnerOnField) return;

    const crBonus =
      ctx.moonsignCount >= 2 ? 30 : ctx.moonsignCount >= 1 ? 15 : 0;
    if (crBonus > 0) {
      ctx.addDynamicBuff({
        id: "gleaming-moon-intent-cr",
        label: `天穹の顕現せし夜4 (会心率+${crBonus}%)`,
        target: "self",
        start: ctx.time,
        duration: 4,
        stats: { cr: crBonus },
      });
    }
    ctx.addDynamicBuff({
      id: "gleaming-moon-intent-react",
      label: "天穹の顕現せし夜4 (チーム月反応ダメ+10%)",
      target: "party",
      start: ctx.time,
      duration: 4,
      stats: {
        reactionDmgBonus: {
          lunarBloom: 10,
          lunarCharged: 10,
          lunarCrystallize: 10,
        },
      },
    });
  },
  description:
    "2セット: 熟知+80 / 4セット: 出場中に味方が月反応を起こすと4秒間、月兆レベルに応じ会心率+15%/30%・チーム月反応ダメ+10%。",
};
