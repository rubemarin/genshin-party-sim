import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const kagurasverity: WeaponDef = {
  id: "kagurasverity",
  name: "神楽の真意",
  enName: "Kagura's Verity",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/kagurasverity.webp",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  onAction: ({ time, refinement, combo, state, addBuff }) => {
    // 神桜の神楽舞: 元素スキル発動時、16s間(星電導強化版24s)「神楽舞」+1層(最大3層, 継続時間更新):
    // ・1層につき元素スキルダメ+12/15/18/21/24% ＆ 星電導ダメ+12/15/18/21/24%
    // ・3層保有時のみ、全元素ダメ+12/15/18/21/24%
    if (!isSkillAction(combo)) return;

    const prevExpire = (state.data.expireAt as number | undefined) ?? -99;
    const prevStacks = time > prevExpire ? 0 : ((state.data.stacks as number | undefined) ?? 0);
    // 3e (八重神子のスキル3連設置) や 2e (クレーのスキル2連) は連続スキル発動として層数を加算
    const castCount = combo.id === "3e" ? 3 : combo.id === "2e" ? 2 : 1;
    const stacks = Math.min(3, prevStacks + castCount);
    const dur = 24;
    state.data.stacks = stacks;
    state.data.expireAt = time + dur;

    const perStack = rScale(refinement, 12, 24);
    const skillDmg = perStack * stacks;
    const elemAll = stacks >= 3 ? perStack : 0;
    addBuff({
      id: "kagura-dance",
      label: `神楽の真意 (${stacks}層 スキル+${skillDmg}%${elemAll > 0 ? `/全元素+${elemAll}%` : ""})`,
      target: "self",
      start: time,
      duration: dur,
      stats: {
        dmgBonus: {
          skill: skillDmg,
          ...(elemAll > 0
            ? {
                pyro: elemAll,
                hydro: elemAll,
                electro: elemAll,
                cryo: elemAll,
                dendro: elemAll,
                anemo: elemAll,
                geo: elemAll,
              }
            : {}),
        },
        stellarConductDmgBonus: skillDmg,
      },
    });
  },
  description: "★5 基礎攻撃力608 / サブ:cd 66.15 / スキル発動で最大3層: スキルダメ＆星電導ダメ+12〜24%/層、3層時全元素ダメ+12〜24%",
};
