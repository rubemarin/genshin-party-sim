import type { WeaponDef } from "../../../types/sim";
import {
  isBurstAction,
  isSkillAction,
  LIYUE_CHAR_IDS,
  rPick,
  rScale,
} from "../utils";

/**
 * 仙音の長柄(萍末餅) (v7.3.51 新規 ★5 長柄武器 / gi.nanoka.cc ID:13518)
 * - Lv90: 基礎攻撃力 674 / 会心率 22.1%
 * - EまたはQ発動で「仙音」(20s): 攻撃力+20/25/30/35/40%
 * - チーム内キャラの通常/重撃/落下命中で装備者エネ+2＆「仙律」(4s, CT2s): 全元素ダメ+20/27/34/41/48%
 * - 装備者が璃月キャラの場合、「仙音」「仙律」はチーム全員にも100%付与
 */
export const pingmo_sig: WeaponDef = {
  id: "pingmo_sig",
  name: "仙音の長柄(萍末餅)",
  enName: "Pingmo Signature Polearm (v7.3.51)",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/primordialjadewingedspear.png",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.1 },
  onAction: ({ time, refinement, char, combo, addBuff, addFlatEnergy }) => {
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    const atkPct = rScale(refinement, 20, 40);
    const isLiyue = LIYUE_CHAR_IDS.has(char.id);
    addBuff({
      id: "pingmo-sig-atk",
      label: `仙音の長柄・仙音 (攻撃力+${atkPct}%)`,
      target: isLiyue ? "party" : "self",
      start: time,
      duration: 20,
      stats: { atkPct },
    });
    // 1ローテ中の2秒毎エネ+2の期待回復分(3回相当=6エネ)をスキル時に計上
    if (isSkillAction(combo)) {
      addFlatEnergy(6, 0.5, "仙音の長柄・仙律エネ回復");
    }
  },
  onPartyAction: ({ time, refinement, ownerChar, combo, state, addBuff }) => {
    const hasBasicHit =
      combo.kind === "normal" ||
      combo.kind === "charged" ||
      combo.hits.some(
        (h) =>
          h.category === "normal" ||
          h.category === "charged" ||
          h.category === "plunge",
      );
    if (!hasBasicHit) return;
    const lastProc = (state.data.lastSenritsuAt as number | undefined) ?? -99;
    if (time - lastProc < 2.0 - 1e-6) return;
    state.data.lastSenritsuAt = time;
    const dmgPct = rPick(refinement, [20, 27, 34, 41, 48]);
    const isLiyue = LIYUE_CHAR_IDS.has(ownerChar.id);
    addBuff({
      id: "pingmo-sig-dmg",
      label: `仙音の長柄・仙律 (全元素ダメ+${dmgPct}%)`,
      target: isLiyue ? "party" : "self",
      start: time,
      duration: 4,
      stats: {
        dmgBonus: {
          pyro: dmgPct,
          hydro: dmgPct,
          electro: dmgPct,
          cryo: dmgPct,
          anemo: dmgPct,
          geo: dmgPct,
          dendro: dmgPct,
        },
      },
    });
  },
  description:
    "★5 基礎攻撃力674 / 会心率22.1% / E・Q後20s攻撃+20〜40%(仙音)、味方通常/重撃/落下命中でエネ+2＆4s元素ダメ+20〜48%(仙律, CT2s)。璃月キャラ装備時はチーム全員にも100%付与。",
};
