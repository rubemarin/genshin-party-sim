import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const fracturedhalo: WeaponDef = {
  id: "fracturedhalo",
  name: "砕け散る光輪",
  enName: "Fractured Halo",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/fracturedhalo.png",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  onAction: ({ time, refinement, combo, hasSelfShield, addBuff }) => {
    // 霜潔の玉冠:
    // ・元素スキルまたは元素爆発発動後20秒間、攻撃力+24/30/36/42/48%
    // ・継続中に装備者自身がシールドを生成した場合のみ、20秒間チーム全員の月感電反応ダメ+40/50/60/70/80%
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    const atkPct = rScale(refinement, 24, 48);
    addBuff({
      id: "fracturedhalo-atk",
      label: `砕け散る光輪 (攻撃力+${atkPct}%)`,
      target: "self",
      start: time,
      duration: 20,
      stats: { atkPct },
    });

    if (hasSelfShield) {
      const lcBonus = rScale(refinement, 40, 80);
      addBuff({
        id: "fracturedhalo-lc",
        label: `砕け散る光輪・雷鳴の勅令 (チーム月感電+${lcBonus}%)`,
        target: "party",
        start: time,
        duration: 20,
        stats: {
          reactionDmgBonus: { lunarCharged: lcBonus },
        },
      });
    }
  },
  description: "★5 基礎攻撃力608 / サブ:cd 66.15 / スキル・爆発後20s攻撃+24〜48%、装備者がシールド生成時のみ20sチーム月感電+40〜80%",
};
