import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, countActiveStacks, rScale } from "../utils";

export const fangofthemountainking: WeaponDef = {
  id: "fangofthemountainking",
  name: "山の王の長牙",
  enName: "Fang of the Mountain King",
  category: "claymore",
  rarity: 5,
  icon: "assets/weapons/fangofthemountainking.png",
  baseAtk: 741,
  subStat: { type: "cr", value: 11.03 },
  onPartyHit: ({ time, ownerSlot, actorSlot, activeSlot, hit, reaction, transformative, state }) => {
    // ターコイズの狩り:
    // ・装備者の元素スキルが敵に命中(出場中, 0.5s CD)で「懸木の祝福」+1層
    // ・チーム内キャラが燃焼または烈開花反応を起こした時(2s CD, 待機中可)で「懸木の祝福」+3層
    // 最大6層、各層独立6秒
    if (actorSlot === ownerSlot && activeSlot === ownerSlot && hit.category === "skill") {
      const skillReadyAt = (state.data.skillCd as number | undefined) ?? -99;
      if (time >= skillReadyAt) {
        state.data.skillCd = time + 0.5;
        addIndependentStack(state.data, "canopyStacks", time, 6, 6);
      }
    }

    const isBurnOrBurgeon =
      reaction === "burning" || reaction === "burgeon" || transformative === "burgeon";
    if (isBurnOrBurgeon) {
      const reactReadyAt = (state.data.reactCd as number | undefined) ?? -99;
      if (time >= reactReadyAt) {
        state.data.reactCd = time + 2.0;
        for (let i = 0; i < 3; i++) {
          addIndependentStack(state.data, "canopyStacks", time, 6, 6);
        }
      }
    }
  },
  onHit: ({ time, refinement, state }) => {
    const stacks = countActiveStacks(state.data, "canopyStacks", time);
    if (stacks > 0) {
      const dmg = rScale(refinement, 10, 20) * stacks;
      return {
        bonusStats: {
          dmgBonus: { skill: dmg, burst: dmg },
        },
      };
    }
  },
  description: "★5 基礎攻撃力741 / サブ:cr 11.03 / スキル命中(+1層,0.5sCD)・チーム燃焼/烈開花(+3層,2sCD)で最大6層(独立6s): スキル・爆発ダメ+10〜20%/層",
};
