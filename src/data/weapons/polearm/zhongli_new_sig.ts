import type { WeaponDef } from "../../../types/sim";
import {
  isBurstAction,
  isSkillAction,
  LIYUE_CHAR_IDS,
  pushWindow,
  isInWindows,
  rPick,
  rScale,
} from "../utils";

/**
 * 岩の契りの長柄(鍾離新餅) (v7.3.51 新規 ★5 長柄武器 / gi.nanoka.cc ID:13519)
 * - Lv90: 基礎攻撃力 476 / 会心ダメージ 110.3%
 * - HP+16/20/24/28/32%
 * - 装備者がシールドを生成後20s「岩の契り」: HP上限1000毎に装備者と出場キャラの与ダメ+0.7〜1.4%(最大+28〜56%)
 * - 装備者が璃月キャラの場合、上記与ダメアップ効果+50%(×1.5倍 → R1最大+42% / R5最大+84%)
 */
export const zhongli_new_sig: WeaponDef = {
  id: "zhongli_new_sig",
  name: "岩の契りの長柄(鍾離新餅)",
  enName: "Zhongli New Signature Polearm (v7.3.51)",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/zhongli_new_sig.webp",
  baseAtk: 476,
  subStat: { type: "cd", value: 110.3 },
  passiveStats: (r) => ({
    hpPct: rScale(r, 16, 32),
  }),
  onAction: ({ time, refinement, char, combo, hasSelfShield, state, addBuff }) => {
    if (!hasSelfShield) return;
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    pushWindow(state.data, "shieldWin", time, 20);
    const per1000 = rPick(refinement, [0.7, 0.875, 1.05, 1.225, 1.4]);
    const baseCap = rPick(refinement, [28, 35, 42, 49, 56]);
    const liyueMult = LIYUE_CHAR_IDS.has(char.id) ? 1.5 : 1.0;
    addBuff({
      id: "zhongli-new-sig-active",
      label: "岩の契りの長柄 (出場キャラ与ダメアップ)",
      target: "active",
      start: time,
      duration: 20,
      dynamic: ({ sourceStats }) => {
        const raw = Math.min(baseCap, Math.floor(sourceStats.hp / 1000) * per1000);
        return { dmgBonus: { all: raw * liyueMult } };
      },
    });
  },
  onHit: ({ time, refinement, char, isOnField, stats, state }) => {
    // 出場中は active バフが適用されるため、装備者が控えから攻撃した時のみ加算（重複防止）
    if (isOnField) return;
    if (!isInWindows(state.data, "shieldWin", time)) return;
    const per1000 = rPick(refinement, [0.7, 0.875, 1.05, 1.225, 1.4]);
    const baseCap = rPick(refinement, [28, 35, 42, 49, 56]);
    const liyueMult = LIYUE_CHAR_IDS.has(char.id) ? 1.5 : 1.0;
    const raw = Math.min(baseCap, Math.floor(stats.hp / 1000) * per1000);
    return {
      bonusStats: {
        dmgBonus: { all: raw * liyueMult },
      },
    };
  },
  description:
    "★5 基礎攻撃力476 / 会心ダメ110.3% / HP+16〜32%。シールド生成後20s、HP1000毎に装備者と出場キャラの与ダメ+0.7〜1.4%(最大+28〜56%、璃月キャラ装備時は×1.5倍で最大+42〜84%)。",
};
