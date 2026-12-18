import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const splendoroftranquilwaters: WeaponDef = {
  id: "splendoroftranquilwaters",
  name: "静水流転の輝き",
  enName: "Splendor of Tranquil Waters",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/splendoroftranquilwaters.png",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  onAction: ({ time, refinement, combo, hasHpChange, addBuff }) => {
    // 湖光の朝夕:
    // ・装備者のHP増減時: スキルダメ+8〜16%/層(6s, 最大3層=24〜48%, 待機中可)
    // ・他味方のHP増減時: 装備者HP上限+14〜28%/層(6s, 最大2層=28〜56%, 待機中可)
    if (!hasHpChange) return;
    if (isSkillAction(combo) || isBurstAction(combo)) {
      const skillDmg = rScale(refinement, 8, 16) * 3;
      const hpPct = rScale(refinement, 14, 28) * 2;
      // フリーナ等の継続HP増減はスキル/爆発中継続してリフレッシュされるため18sカバー
      addBuff({
        id: "splendor-passive",
        label: `静水流転の輝き (スキル+${skillDmg}% / HP+${hpPct}%)`,
        target: "self",
        start: time,
        duration: 18,
        stats: {
          dmgBonus: { skill: skillDmg },
          hpPct,
        },
      });
    }
  },
  onHit: ({ time, refinement, hasHpChange, lastHpChangeAt, addDynamicBuff }) => {
    // ヒーラー/自傷編成でなくても、敵攻撃による被弾・回復で直近6秒以内にHP増減が発生していれば発動
    if (hasHpChange) return;
    if (lastHpChangeAt >= 0 && time - lastHpChangeAt <= 6) {
      const skillDmg = rScale(refinement, 8, 16);
      addDynamicBuff({
        id: "splendor-hit-hpchange",
        label: `静水流転の輝き 被弾/回復(スキル+${skillDmg}%)`,
        target: "self",
        start: time,
        duration: 6,
        stats: {
          dmgBonus: { skill: skillDmg },
        },
      });
    }
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / HP増減発生時: スキルダメ+8〜16%×3層(6s)、他味方HP増減時HP上限+14〜28%×2層(6s)",
};
