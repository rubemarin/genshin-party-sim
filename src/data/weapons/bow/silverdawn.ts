import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

/**
 * 白銀の夜明け (Silverdawn) ★5 弓
 * 公式仕様 (kqmsim silverdawn.go):
 * - 元素スキルまたは元素爆発発動時、6秒間の「白冠の遺贈」を獲得:
 *   攻撃力+40/52/64/76/88%（0.28 + 0.12*r）、星反応会心ダメージ+40/52/64/76/88%。
 * - 「白冠の遺贈」継続中に装備者が星反応を起こす、または星反応ダメージを与えると（0.1秒CD、最大8回）、
 *   継続時間+3秒延長。
 * - さらに15秒毎に1回、元素エネルギーを10/10.5/11/11.5/12回復（9.5 + 0.5*r）。
 */
export function createSilverdawnWeapon(overrides: {
  id: string;
  name: string;
  icon: string;
  description: string;
}): WeaponDef {
  return {
    id: overrides.id,
    name: overrides.name,
    enName: "Silverdawn",
    category: "bow",
    rarity: 5,
    icon: overrides.icon,
    baseAtk: 674,
    subStat: { type: "cd", value: 44.1 },
    onAction: ({ time, char, combo, refinement, state, addFlatEnergy }) => {
      if (!isSkillAction(combo) && !isBurstAction(combo)) return;
      state.data.endAt = time + 6;
      state.data.extCount = 0;

      const energyReadyAt = (state.data.energyReadyAt as number | undefined) ?? -99;
      if (time >= energyReadyAt) {
        state.data.energyReadyAt = time + 15;
        const energyAmt = 9.5 + 0.5 * Math.max(1, Math.min(5, refinement));
        addFlatEnergy(energyAmt, 1.5, `${char.name} ${overrides.name}`);
      }
    },
    onHit: ({ time, isStellarEvent, refinement, state }) => {
      let endAt = (state.data.endAt as number | undefined) ?? -1;
      if (time > endAt) return;

      if (isStellarEvent) {
        const extCount = (state.data.extCount as number | undefined) ?? 0;
        const lastExt = (state.data.lastExt as number | undefined) ?? -99;
        if (extCount < 8 && time - lastExt >= 0.1) {
          endAt += 3;
          state.data.endAt = endAt;
          state.data.extCount = extCount + 1;
          state.data.lastExt = time;
        }
      }

      const val = rScale(refinement, 40, 88);
      return {
        bonusStats: {
          atkPct: val,
          stellarCdBonus: val,
        },
      };
    },
    description: overrides.description,
  };
}

export const silverdawn: WeaponDef = createSilverdawnWeapon({
  id: "silverdawn",
  name: "白銀の夜明け",
  icon: "assets/weapons/silverdawn.webp",
  description:
    "★5 基礎攻撃力674 / サブ:会心ダメ44.1%。スキル・爆発後6秒間（星反応で+3秒延長×最大8回）攻撃力+40〜88%＆星反応会心ダメ+40〜88%、15秒毎にエネルギー+10〜12回復。",
});
