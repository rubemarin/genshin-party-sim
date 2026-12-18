import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, countActiveStacks, rScale } from "../utils";

export const whitelakefrostfeather: WeaponDef = {
  id: "whitelakefrostfeather",
  name: "白銀の湖を舞う翼",
  enName: "Whitelake Frostfeather",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/whitelakefrostfeather.webp",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  onHit: ({ time, refinement, hit, isStellarEvent, state, addFlatEnergy }) => {
    // 雪鳥のフィナーレ:
    // ・装備者の元素スキルが敵に命中すると「湖色の哀しみ」獲得(0.1s CD, 8s独立継続, 最大3層, 待機中可): 攻撃力+8〜16%/層
    // ・3層保有時のみ、装備者が与える星反応ダメージの会心ダメージ+50〜100%（チーム配布なし・装備者のみ）
    // ・星反応を起こす/星反応ダメを与えた時、装備者のエネルギー回復+4〜8 (3.5s CD, 待機中可)
    if (hit.category === "skill" || hit.stellarType) {
      const nextAt = (state.data.stackCd as number | undefined) ?? -99;
      if (time >= nextAt) {
        state.data.stackCd = time + 0.1;
        addIndependentStack(state.data, "lakeStacks", time, 8, 3);
      }
    }
    if (isStellarEvent) {
      const eCd = (state.data.energyCd as number | undefined) ?? -99;
      if (time >= eCd) {
        state.data.energyCd = time + 3.5;
        addFlatEnergy(rScale(refinement, 4, 8), 0.05);
      }
    }
    const stacks = countActiveStacks(state.data, "lakeStacks", time);
    if (stacks > 0) {
      return {
        bonusStats: {
          atkPct: rScale(refinement, 8, 16) * stacks,
          stellarCdBonus: stacks >= 3 ? rScale(refinement, 50, 100) : 0,
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / スキル命中で攻撃+8〜16%×3層(8s)、3層時装備者の星反応会心ダメ+50〜100%、星反応時エネ+4〜8(3.5sCD)",
};
