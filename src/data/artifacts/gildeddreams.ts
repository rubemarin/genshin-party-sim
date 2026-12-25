import type { ArtifactSetDef } from "../../types/sim";

export const gildeddreams: ArtifactSetDef = {
  id: "gildeddreams",
  name: "金メッキの夢",
  enName: "Gilded Dreams",
  icon: "assets/artifacts/gildeddreams.webp",
  twoPiece: {
    em: 80,
  },
  onHit: (ctx) => {
    const activeUntil = (ctx.state.data.activeUntil as number | undefined) ?? -99;
    const nextTriggerAt = (ctx.state.data.nextTriggerAt as number | undefined) ?? -99;
    if (ctx.reaction && ctx.time >= nextTriggerAt - 1e-6) {
      ctx.state.data.activeUntil = ctx.time + 8.0;
      ctx.state.data.nextTriggerAt = ctx.time + 8.0;
    }
    const until = (ctx.state.data.activeUntil as number | undefined) ?? activeUntil;
    if (ctx.time <= until + 1e-6) {
      let same = 0;
      let diff = 0;
      for (let i = 0; i < ctx.partyElements.length; i++) {
        if (i === ctx.slotIndex) continue;
        if (ctx.partyElements[i] === ctx.char.element) same += 1;
        else diff += 1;
      }
      same = Math.min(3, same);
      diff = Math.min(3, diff);
      return {
        bonusStats: {
          atkPct: same * 14,
          em: diff * 50,
        },
      };
    }
  },
  description:
    "2セット: 元素熟知+80 / 4セット: 元素反応後8秒間、同元素の味方1名毎ATK+14%、異元素の味方1名毎熟知+50（各最大3名・CT8秒・待機中発動可）。",
};
