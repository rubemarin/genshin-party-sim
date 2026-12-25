import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const lightbearingmoonshard: WeaponDef = {
  id: "lightbearingmoonshard",
  name: "三日月の含光",
  enName: "Lightbearing Moonshard",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/lightbearingmoonshard.png",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    defPct: rScale(r, 20, 40),
  }),
  onAction: ({ time, refinement, combo, addBuff }) => {
    // 琅玕演義: 元素スキル発動後の5秒間、月結晶反応によるダメージ+64%〜128% (茲白 N4sE 内の sE も含む)
    if (isSkillAction(combo) || combo.id === "n4se") {
      const lunarBonus = rScale(refinement, 64, 128);
      const startAt = combo.id === "n4se" ? time + 2.5 : time;
      addBuff({
        id: "lightbearingmoonshard-lunar",
        label: `三日月の含光 (月結晶+${lunarBonus}%)`,
        target: "self",
        start: startAt,
        duration: 5,
        stats: { reactionDmgBonus: { lunarCrystallize: lunarBonus } },
      });
    }
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / 防御力+20〜40%、スキル発動後5秒間 月結晶反応ダメ+64〜128%",
};
