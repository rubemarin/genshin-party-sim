import type { ArtifactSetDef } from "../../types/sim";
import {
  isBurstAction,
  isInWindows,
  isSkillAction,
  pushWindow,
} from "../weapons/utils";

export const relicofhistory: ArtifactSetDef = {
  id: "relicofhistory",
  name: "歴史の遺物",
  enName: "Relic of History",
  icon: "assets/artifacts/relicofhistory.webp",
  twoPiece: {
    atkPct: 18,
  },
  onAction: (ctx) => {
    // 本家仕様 (epochal.go): 通常・スキル・爆発発動で星火獲得（最大2層、出場中3秒ごとに1層減少→最大6秒維持）
    if (
      ctx.combo.kind === "normal" ||
      isSkillAction(ctx.combo) ||
      isBurstAction(ctx.combo)
    ) {
      pushWindow(ctx.state.data, "starsparkWindows", ctx.time, 6);
    }
  },
  onHit: (ctx) => {
    // 星火所持中のみ、氷元素ダメ会心率+20%、星反応ダメージなら追加で+20%(計+40%)
    if (ctx.hit.element !== "cryo") return;
    if (!isInWindows(ctx.actionState.data, "starsparkWindows", ctx.time)) {
      return;
    }
    const crBonus = ctx.isStellarEvent ? 40 : 20;
    return { bonusStats: { cr: crBonus } };
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 通常/スキル/爆発で星火獲得。所持中、氷元素ダメ会心率+20%、星反応ダメージならさらに+20%(計+40%)。",
};
