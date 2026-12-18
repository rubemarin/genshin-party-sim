import type { ArtifactSetDef, ElementType } from "../../types/sim";

const CRYSTALLIZE_ELEMENTS: ElementType[] = ["pyro", "hydro", "electro", "cryo"];

export const archaicpetra: ArtifactSetDef = {
  id: "archaicpetra",
  name: "悠久の磐岩",
  enName: "Archaic Petra",
  icon: "assets/artifacts/archaicpetra.png",
  twoPiece: {
    dmgBonus: {
      geo: 15,
    },
  },
  onHit: (ctx) => {
    // 装備者が出場中に結晶反応（欠片獲得）を起こすと対応元素ダメ+35%（10秒）
    if (!ctx.isOnField) return;
    if (ctx.reaction !== "crystallize" && ctx.transformative !== "crystallize") {
      return;
    }
    const targetEl = CRYSTALLIZE_ELEMENTS.find((el) => ctx.hasAura(el));
    if (!targetEl) return;
    ctx.addDynamicBuff({
      id: "archaicpetra",
      label: `悠久の磐岩4 (${targetEl}ダメ+35%)`,
      target: "party",
      start: ctx.time,
      duration: 10,
      stats: { dmgBonus: { [targetEl]: 35 } },
    });
  },
  description:
    "2セット: 岩ダメ+15% / 4セット: 結晶欠片獲得で対応元素ダメ+35%(10秒)。",
};
