import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const crimsonmoonssemblance: WeaponDef = {
  id: "crimsonmoonssemblance",
  name: "赤月のシルエット",
  enName: "Crimson Moon's Semblance",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/crimsonmoonssemblance.png",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  onAction: ({ time, combo, hasBondOfLife, state }) => {
    // 自前で命の契約を30%以上獲得するキャラ(アルレッキーノ等)がスキルまたは重撃コンボを開始した時刻を記録
    if (
      hasBondOfLife &&
      (isSkillAction(combo) || combo.kind === "charged" || combo.id.startsWith("ca_"))
    ) {
      if (state.data.selfBolSince === undefined) {
        state.data.selfBolSince = time;
      }
    }
  },
  onHit: ({ time, refinement, hit, isOnField, hasBondOfLife, hasHealer, state }) => {
    // 灰の太陽の余映:
    // ・重撃が敵に命中するとHP上限25%の命の契約付与 (14s CD)
    // ・装備者が命の契約を持っている時、与ダメ+12/16/20/24/28%
    // ・命の契約の数値がHP上限30%以上の時、与ダメがさらに+24/32/40/48/56% (計+36〜84%)
    const icdReadyAt = (state.data.caDebtReadyAt as number | undefined) ?? -99;
    let debtRatio = (state.data.debtRatio as number | undefined) ?? 0;

    if (isOnField && hit.category === "charged" && time >= icdReadyAt) {
      state.data.caDebtReadyAt = time + 14;
      // ヒーラーあり編成(アルレッキーノ以外の通常キャラ)では既存契約が回復解除されるため25%上書き、ヒーラーなしなら累積
      debtRatio = !hasBondOfLife && hasHealer ? 0.25 : debtRatio + 0.25;
      state.data.debtRatio = debtRatio;
    }

    const selfBolSince = state.data.selfBolSince as number | undefined;
    if (hasBondOfLife && selfBolSince !== undefined && time >= selfBolSince - 0.001) {
      debtRatio = Math.max(debtRatio, 1.3); // アルレッキーノ等の自前契約(>=30%HP)
    }

    if (debtRatio > 0) {
      let dmg = rScale(refinement, 12, 28);
      if (debtRatio >= 0.3) {
        dmg += rScale(refinement, 24, 56);
      }
      return {
        bonusStats: {
          dmgBonus: { all: dmg },
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / 重撃命中でHP25%命の契約付与(14sCD)、契約保持中与ダメ+12〜28%(契約30%以上時はさらに+24〜56%)",
};
