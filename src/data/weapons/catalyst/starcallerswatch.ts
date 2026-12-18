import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const starcallerswatch: WeaponDef = {
  id: "starcallerswatch",
  name: "祭星者の眺め",
  enName: "Starcaller's Watch",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/starcallerswatch.png",
  baseAtk: 542,
  subStat: { type: "em", value: 264.61 },
  passiveStats: (r) => ({
    // 風と太陽への捧げ物: 常時元素熟知+100/125/150/175/200
    em: rScale(r, 100, 200),
  }),
  onAction: ({ time, refinement, combo, hasSelfShield, state, addBuff }) => {
    // 装備者がシールドを生成した後の15秒間(14s CD)、「夜を映す鏡」: フィールド上キャラの全与ダメ+28/35/42/49/56%
    if (!hasSelfShield) return;
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    const readyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.cdReadyAt = time + 14;

    const dmg = rScale(refinement, 28, 56);
    addBuff({
      id: "starcaller-mirror",
      label: `祭星者の眺め・夜を映す鏡 (出場キャラ全ダメ+${dmg}%)`,
      target: "active",
      start: time,
      duration: 15,
      stats: { dmgBonus: { all: dmg } },
    });
  },
  description: "★5 基礎攻撃力542 / サブ:em 264.61 / 熟知+100〜200、装備者がシールド生成時15s(14sCD)出場キャラの全与ダメ+28〜56%",
};
