import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { xiao_new } from "./xiao_new";

/**
 * 魈(v3) (Xiao - Ver.7.4 β V3 啓玄・顕陽 強化版) ★5 風 / 長柄武器
 * V2 → V3 変更点:
 * - A4: スキル「風輪両立」 1.5倍 → 1.8倍
 * - C1: 奮羽獲得時に攻撃力+50% (10s) を追加
 * - C2: 出場中HP減少毎の会心ダメ 1層 +25% → +40% (最大3層 +75% → +120%)
 * - C6: 奮羽消費追撃 1層 180% → 250%
 */
function buildXiaoV3Combos(cons: number): ComboActionDef[] {
  return (xiao_new.getCombos ? xiao_new.getCombos(cons) : xiao_new.combos).map((c) => ({ ...c }));
}

export const xiao_v3: CharacterDef = {
  ...xiao_new,
  id: "xiao_v3",
  name: "魈(v3)",
  enName: "Xiao (v3)",
  combos: buildXiaoV3Combos(0),
  getCombos: buildXiaoV3Combos,
};
