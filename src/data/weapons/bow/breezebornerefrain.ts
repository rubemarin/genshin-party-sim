import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 風に遊ぶ弦 (Breezeborne Refrain) ★4 弓
 * 公式仕様 (kqmsim breezebornerefrain.go):
 * - 常時: 元素チャージ効率+20/25/30/35/40%（0.15 + 0.05*r）。
 * - 装備者の元素スキルまたは元素爆発が敵に命中すると（0.03秒CD、待機中可）、「清純の讃歌」1層を獲得（最大3層）。
 * - 3層到達時、全層を消費して12秒間チーム全員の星反応ダメージ+24/30/36/42/48%（0.18 + 0.06*r）。
 *   （この12秒間は新たにスタックを獲得できない）
 */
export const breezebornerefrain: WeaponDef = {
  id: "breezebornerefrain",
  name: "風に遊ぶ弦",
  enName: "Breezeborne Refrain",
  category: "bow",
  rarity: 4,
  icon: "assets/weapons/breezebornerefrain.png",
  baseAtk: 510,
  subStat: { type: "cr", value: 27.56 },
  passiveStats: (r) => ({
    er: rScale(r, 20, 40),
  }),
  onHit: ({ time, hit, refinement, state, addDynamicBuff }) => {
    if (hit.category !== "skill" && hit.category !== "burst") return;
    const activeEnd = (state.data.activeEnd as number | undefined) ?? -1;
    if (time < activeEnd) return;

    const lastStackAt = (state.data.lastStackAt as number | undefined) ?? -99;
    if (time - lastStackAt < 0.03) return;
    state.data.lastStackAt = time;

    const stacks = ((state.data.stacks as number | undefined) ?? 0) + 1;
    if (stacks >= 3) {
      state.data.stacks = 0;
      state.data.activeEnd = time + 12;
      const stellarDmgBonus = rScale(refinement, 24, 48);
      addDynamicBuff({
        id: "breezeborne-viper",
        label: `風に遊ぶ弦 (チーム星反応ダメ+${stellarDmgBonus.toFixed(0)}%)`,
        target: "party",
        start: time,
        duration: 12,
        stats: { stellarDmgBonus },
      });
    } else {
      state.data.stacks = stacks;
    }
  },
  description:
    "★4 基礎攻撃力510 / サブ:会心率27.6%。元素チャージ効率+20〜40%。スキル・爆発が計3回命中すると12秒間チーム全員の星反応ダメ+24〜48%。",
};
