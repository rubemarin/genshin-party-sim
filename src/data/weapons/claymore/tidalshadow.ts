import type { WeaponDef } from "../../../types/sim";
import { HEALER_CHAR_IDS, isBurstAction, isSkillAction, rScale } from "../utils";

export const tidalshadow: WeaponDef = {
  id: "tidalshadow",
  name: "タイダル・シャドー",
  enName: "Tidal Shadow",
  category: "claymore",
  rarity: 4,
  icon: "assets/weapons/tidalshadow.webp",
  baseAtk: 510,
  subStat: { type: "atkPct", value: 41.35 },
  onPartyAction: ({ time, refinement, actorChar, combo, addBuff }) => {
    // 巡航の白波: 治療を受けた後、攻撃力+24/30/36/42/48%、継続時間8秒 (待機中も発動可)
    // パーティのヒーラー（フリーナ通常ウーシア運用を除く）が回復スキル/爆発を発動した時に治療発生とみなす
    if (actorChar.id === "furina") return;
    if (!HEALER_CHAR_IDS.has(actorChar.id)) return;
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;

    // 継続回復フィールド（offFields持ち）の場合は最終回復ティックから+8秒まで更新
    const healSpan =
      combo.offFields && combo.offFields.length > 0
        ? Math.max(
            ...combo.offFields.map(
              (of) => of.startOffset + of.interval * Math.max(0, of.count - 1),
            ),
          )
        : 0;
    const duration = Math.min(20, 8 + healSpan);
    const atkPct = rScale(refinement, 24, 48);
    addBuff({
      id: "tidalshadow-atk",
      label: `タイダル・シャドー (治療後攻撃力+${atkPct}%)`,
      target: "self",
      start: time,
      duration,
      stats: { atkPct },
    });
  },
  description: "★4 基礎攻撃力510 / サブ:atkPct 41.35 / 治療を受けた後8s攻撃力+24〜48%(待機中発動可)",
};
