import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const tamayurateinoohanashi: WeaponDef = {
  id: "tamayurateinoohanashi",
  name: "玉響停の御話",
  enName: "Tamayuratei no Ohanashi",
  category: "polearm",
  rarity: 4,
  icon: "assets/weapons/tamayurateinoohanashi.webp",
  baseAtk: 565,
  subStat: { type: "er", value: 30.63 },
  onAction: ({ time, refinement, combo, addBuff }) => {
    // 奔走する夜行灯: 元素スキル発動時、攻撃力+20/25/30/35/40%、移動速度+10%、継続時間10秒
    if (!isSkillAction(combo)) return;
    const atkPct = rScale(refinement, 20, 40);
    addBuff({
      id: "tamayuratei-atk",
      label: `玉響停の御話 (攻撃力+${atkPct}%)`,
      target: "self",
      start: time,
      duration: 10,
      stats: { atkPct },
    });
  },
  description: "★4 基礎攻撃力565 / サブ:er 30.63 / 元素スキル発動後10s、攻撃力+20〜40%",
};
