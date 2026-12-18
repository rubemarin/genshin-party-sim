import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, rScale } from "../utils";

export const absolution: WeaponDef = {
  id: "absolution",
  name: "赦罪",
  enName: "Absolution",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/absolution.png",
  baseAtk: 674,
  subStat: { type: "cd", value: 44.1 },
  passiveStats: (r) => ({
    cd: rScale(r, 20, 40),
  }),
  onAction: ({ time, refinement, combo, hasBondOfLife, state, addBuff }) => {
    // 死の契約: 命の契約の数値が増加する時、装備者の与えるダメージ+16〜32% (6s, 最大3層)
    if (!hasBondOfLife) return;
    // クロリンデ等のスキル/通常連撃/爆発で命の契約が増加するアクション時にスタック付与
    if (combo.kind === "skill" || combo.kind === "burst" || combo.kind === "normal" || combo.kind === "special") {
      // 1アクションで複数回契約が増える連撃(クロリンデE中など)は3層到達を反映
      const gainCount = combo.hits.length >= 6 ? 3 : 1;
      let stacks = 0;
      for (let k = 0; k < gainCount; k++) {
        stacks = addIndependentStack(state.data, "bolStacks", time, 6, 3);
      }
      const dmgAll = rScale(refinement, 16, 32) * stacks;
      addBuff({
        id: "absolution-dmg",
        label: `赦罪 (${stacks}層 全ダメ+${dmgAll}%)`,
        target: "self",
        start: time,
        duration: 6,
        stats: { dmgBonus: { all: dmgAll } },
      });
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cd 44.1 / 会心ダメ+20〜40%、命の契約増加時 与ダメ+16〜32%×最大3層(6s)",
};
