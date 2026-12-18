import type { WeaponDef } from "../../../types/sim";
import { getHealActionSpanSec, rScale } from "../utils";

export const symphonistofscents: WeaponDef = {
  id: "symphonistofscents",
  name: "香りのシンフォニスト",
  enName: "Symphonist of Scents",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/symphonistofscents.png",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  passiveStats: (r) => ({
    // 百味のシンフォニー: 常時攻撃力+12/15/18/21/24%
    atkPct: rScale(r, 12, 24),
  }),
  onAction: ({ time, refinement, char, combo, addBuff }) => {
    // 装備者が治療を行った時、装備者と治療を受けたキャラに3秒間「甘美なる調べ」: 攻撃力+32/40/48/56/64% (待機中発動可)
    const healSpan = getHealActionSpanSec(char.id, combo);
    if (healSpan === null) return;

    const duration = Math.min(20, 3 + healSpan);
    const atkPct = rScale(refinement, 32, 64);
    addBuff({
      id: "symphonist-heal",
      label: `香りのシンフォニスト・甘美なる調べ (攻撃力+${atkPct}%)`,
      target: "party",
      start: time,
      duration,
      stats: { atkPct },
    });
  },
  onHit: ({ refinement, isOnField }) => {
    // 装備者が待機中の時、攻撃力がさらに+12/15/18/21/24%
    if (!isOnField) {
      return {
        bonusStats: {
          atkPct: rScale(refinement, 12, 24),
        },
      };
    }
  },
  description: "★5 基礎攻撃力608 / サブ:cd 66.15 / 常時攻撃+12〜24%(待機中さらに+12〜24%)、治療発動後3s装備者と治療対象に攻撃+32〜64%",
};
