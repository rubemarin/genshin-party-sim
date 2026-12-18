import type { ArtifactSetDef } from "../../types/sim";
import { isBurstAction, isSkillAction } from "../weapons/utils";

export const obsidiancodex: ArtifactSetDef = {
  id: "obsidiancodex",
  name: "黒曜の秘典",
  enName: "Obsidian Codex",
  icon: "assets/artifacts/obsidiancodex.png",
  twoPiece: {},
  passiveStats: (ctx) => {
    // 2セット: 夜魂の加護状態かつフィールド上（ナタキャラのみ）で与ダメ+15%
    if (!ctx.hasNightsoul) return {};
    return {
      dmgBonus: { all: 15 },
    };
  },
  onAction: (ctx) => {
    // 4セット: ナタキャラが夜魂値消費（スキル/爆発/特殊コンボ）後6秒間会心率+40%
    if (!ctx.hasNightsoul) return;
    if (
      isSkillAction(ctx.combo) ||
      isBurstAction(ctx.combo) ||
      ctx.combo.kind === "special" ||
      ctx.combo.kind === "charged" ||
      ctx.combo.kind === "normal"
    ) {
      ctx.addBuff({
        id: "obsidiancodex",
        label: "黒曜の秘典4 (会心率+40%)",
        target: "self",
        start: ctx.time,
        duration: 6,
        stats: { cr: 40 },
      });
    }
  },
  description:
    "2セット: 夜魂の加護中ダメ+15% / 4セット: 夜魂値消費で6秒間会心率+40%（ナタキャラ限定）。",
};
