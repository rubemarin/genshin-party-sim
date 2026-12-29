import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { pingmo } from "./pingmo";

/**
 * 萍末(v3) (Pingmo - Ver.7.4 β V3) ★5 水 / 長柄武器 / 啓玄・顕陽＆洞陰
 * V2 → V3 変更点:
 * - 滌塵の控えスキル・爆発加算: 58.32% → 87.55% ATK (ATK上限2500維持)
 * - C2: 滌塵倍率 1.5倍 → 1.6倍 / 大合儀の攻撃力+30%もチーム全員対象に拡大
 * - C6: 爆発後通常攻撃への加算ダメージ 360% → 500% ATK
 */
function buildPingmoV3Combos(cons: number): ComboActionDef[] {
  return (pingmo.getCombos ? pingmo.getCombos(cons) : pingmo.combos).map((c) => ({ ...c }));
}

export const pingmo_v3: CharacterDef = {
  ...pingmo,
  id: "pingmo_v3",
  name: "萍末(v3)",
  enName: "Pingmo (v3)",
  combos: buildPingmoV3Combos(0),
  getCombos: buildPingmoV3Combos,
};
