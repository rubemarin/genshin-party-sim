import type { ArtifactSetDef, ElementType } from "../../types/sim";

export const viridescentvenerer: ArtifactSetDef = {
  id: "viridescentvenerer",
  name: "翠緑の影",
  enName: "Viridescent Venerer",
  icon: "assets/artifacts/viridescentvenerer.png",
  twoPiece: {
    dmgBonus: {
      anemo: 15,
    },
  },
  fourPiece: {
    reactionDmgBonus: {
      swirl: 60,
    },
  },
  onHit: (ctx) => {
    // 本家仕様: 装備者が出場中に拡散反応を起こした時のみ、対象元素耐性-40%(10秒)
    if (!ctx.isOnField || !ctx.swirlElement) return;
    const swirlEls: ElementType[] = [ctx.swirlElement];
    if (ctx.extraSwirlElement && ctx.extraSwirlElement !== ctx.swirlElement) {
      swirlEls.push(ctx.extraSwirlElement);
    }
    for (const swEl of swirlEls) {
      ctx.addDynamicBuff({
        id: `vv-${swEl}`,
        label: `翠緑4 (${swEl}耐性-40%)`,
        target: "party",
        start: ctx.time,
        duration: 10,
        stats: { resShred: { [swEl]: 40 } },
      });
    }
  },
  description:
    "2セット: 風ダメ+15% / 4セット: 拡散ダメ+60%、出場中の拡散元素の敵耐性-40%(10秒)。",
};
