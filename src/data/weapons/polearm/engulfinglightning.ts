import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, rScale } from "../utils";

export const engulfinglightning: WeaponDef = {
  id: "engulfinglightning",
  name: "草薙の稲光",
  enName: "Engulfing Lightning",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/engulfinglightning.png",
  baseAtk: 608,
  subStat: { type: "er", value: 55.13 },
  convertStats: (r, stats) => {
    // 非時の夢・常世の食: 元素チャージ効率が100%を超えた分の28/35/42/49/56%を攻撃力%に変換 (最大+80/90/100/110/120%)
    const overEr = Math.max(0, stats.er - 100);
    const mult = rScale(r, 28, 56) / 100;
    const cap = rScale(r, 80, 120);
    return {
      atkPct: Math.min(cap, overEr * mult),
    };
  },
  onAction: ({ time, refinement, combo, addBuff }) => {
    // 元素爆発を発動した後の12秒間、元素チャージ効率+30/35/40/45/50% (上限の範囲内で攻撃力%変換分も連動増加)
    if (!isBurstAction(combo)) return;
    const erGain = rScale(refinement, 30, 50);
    const mult = rScale(refinement, 28, 56) / 100;
    const cap = rScale(refinement, 80, 120);
    addBuff({
      id: "engulfing-burst",
      label: `草薙の稲光 (爆発後ER+${erGain}%)`,
      target: "self",
      start: time,
      duration: 12,
      dynamic: ({ sourceStats }) => {
        const baseAtkBonus = Math.min(cap, Math.max(0, sourceStats.er - 100) * mult);
        const afterAtkBonus = Math.min(cap, Math.max(0, sourceStats.er + erGain - 100) * mult);
        return {
          er: erGain,
          atkPct: Math.max(0, afterAtkBonus - baseAtkBonus),
        };
      },
    });
  },
  description: "★5 基礎攻撃力608 / サブ:er 55.13 / ER100%超過分の28〜56%を攻撃力%へ変換(上限80〜120%)、爆発後12s ER+30〜50%",
};
