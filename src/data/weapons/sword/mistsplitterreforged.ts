import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isInWindows, pushWindow, rScale } from "../utils";

export const mistsplitterreforged: WeaponDef = {
  id: "mistsplitterreforged",
  name: "霧切の廻光",
  enName: "Mistsplitter Reforged",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/mistsplitterreforged.webp",
  baseAtk: 674,
  subStat: { type: "cd", value: 44.1 },
  passiveStats: (r) => {
    // 霧切の御腰物: 常時 全元素ダメージ+12〜24%
    const elemAll = rScale(r, 12, 24);
    return {
      dmgBonus: {
        pyro: elemAll,
        hydro: elemAll,
        electro: elemAll,
        cryo: elemAll,
        dendro: elemAll,
        anemo: elemAll,
        geo: elemAll,
      },
    };
  },
  onAction: ({ time, combo, state }) => {
    // 巴紋②: 元素爆発発動時、10秒間1層獲得
    if (isBurstAction(combo)) {
      pushWindow(state.data, "burstEmblem", time, 10);
    }
  },
  onHit: ({ time, refinement, char, hit, isEnergyBelowMax, state }) => {
    // 巴紋①: 通常攻撃で元素ダメージを与えた時、5秒間1層獲得
    if (hit.category === "normal" && hit.element !== "physical") {
      state.data.naEmblemUntil = time + 5;
    }
    let stacks = 0;
    const naUntil = (state.data.naEmblemUntil as number | undefined) ?? -1;
    if (time <= naUntil) stacks++;
    if (isInWindows(state.data, "burstEmblem", time)) stacks++;
    if (isEnergyBelowMax) stacks++;

    if (stacks > 0) {
      // 1/2/3層: R1 8/16/28% 〜 R5 16/32/56%
      const r1Vals = [0, 8, 16, 28];
      const r5Vals = [0, 16, 32, 56];
      const bonus = rScale(refinement, r1Vals[stacks], r5Vals[stacks]);
      return {
        bonusStats: {
          dmgBonus: { [char.element]: bonus },
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cd 44.1 / 常時全元素+12〜24%、霧切の巴紋(通常元素5s・爆発10s・エネ未満)1/2/3層で自元素+8/16/28%〜16/32/56%",
};
