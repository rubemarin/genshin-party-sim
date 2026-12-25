import type { ArtifactSetDef } from "../../types/sim";
import { getHealActionSpanSec } from "../weapons/utils";

export const songofdayspast: ArtifactSetDef = {
  id: "songofdayspast",
  name: "在りし日の歌",
  enName: "Song of Days Past",
  icon: "assets/artifacts/songofdayspast.webp",
  twoPiece: {},
  onAction: (ctx) => {
    const healSpan = getHealActionSpanSec(ctx.char.id, ctx.combo);
    if (healSpan === null) return;
    // 回復開始6秒後から10秒間、出場キャラの攻撃5回に記録回復量上限15000×8% = +1200実数ダメ加算
    ctx.addBuff({
      id: "songofdayspast",
      label: "在りし日の歌4 (出場キャラ実数ダメ+1200)",
      target: "active",
      start: ctx.time + 6.0,
      duration: 10.0,
      stats: {
        flatDmg: {
          normal: 1200,
          charged: 1200,
          plunge: 1200,
          skill: 1200,
          burst: 1200,
        },
      },
    });
  },
  description:
    "2セット: 与える治療効果+15% / 4セット: 治療後6秒記録(上限15,000)し、続く10秒間出場キャラの攻撃5回に記録回復量の8%(最大+1,200)を実数加算。",
};
