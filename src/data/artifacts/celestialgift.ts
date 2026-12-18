import type { ArtifactSetDef } from "../../types/sim";
import { isSkillAction } from "../weapons/utils";

export const celestialgift: ArtifactSetDef = {
  id: "celestialgift",
  name: "天からの贈り物",
  enName: "Celestial Gift",
  icon: "assets/artifacts/celestialgift.png",
  twoPiece: {
    er: 20,
  },
  onAction: (ctx) => {
    // 本家仕様 (celestialgift.go): 魔導キャラ装備時のみ発動
    if (!ctx.isHexereiChar) return;
    if (!isSkillAction(ctx.combo)) return;

    const holderEl = ctx.char.element;
    if (!ctx.hasHexerei) {
      // 魔導1人: 装備者元素のみチーム+20% (20秒)
      ctx.addBuff({
        id: `celestialgift-holder-${holderEl}`,
        label: `天からの贈り物4 (${holderEl}ダメ+20%)`,
        target: "party",
        start: ctx.time + 0.2,
        duration: 20,
        stats: { dmgBonus: { [holderEl]: 20 } },
      });
      return;
    }

    // 魔導2人以上: 装備者元素+40% (チーム全員) + 出場キャラ元素+40% (同元素は重複なし)
    ctx.addBuff({
      id: `celestialgift-holder-${holderEl}`,
      label: `天からの贈り物4・魔導 (${holderEl}ダメ+40%)`,
      target: "party",
      start: ctx.time + 0.2,
      duration: 20,
      stats: { dmgBonus: { [holderEl]: 40 } },
    });
    ctx.addBuff({
      id: "celestialgift-active-el",
      label: "天からの贈り物4・魔導 (出場キャラ元素ダメ+40%)",
      target: "active",
      start: ctx.time + 0.2,
      duration: 20,
      dynamic: (dctx) => {
        const targetIdx = dctx.partySlots.indexOf(dctx.targetSlot);
        const targetEl =
          targetIdx >= 0 ? dctx.partyElements?.[targetIdx] : undefined;
        if (!targetEl || targetEl === holderEl) return {};
        return { dmgBonus: { [targetEl]: 40 } };
      },
    });
  },
  description:
    "2セット: チャージ効率+20% / 4セット: 魔導キャラがスキル発動後20秒間、装備者元素ダメ+20%（魔導2人以上で装備者＆出場キャラ元素ダメ+40%）。",
};
