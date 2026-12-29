import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { ganyu_new } from "./ganyu_new";

/**
 * 甘雨(v3) (Ganyu - Ver.7.4 β V3 啓玄・顕陽 強化版) ★5 氷 / 弓
 * V2 → V3 変更点:
 * - 小合儀 (氷1名): 氷蓮消費の霜華満開 3倍 → 4倍
 * - 小合儀 (氷2名+): 玄霜章典の追加霜華満開 2倍 → 3倍
 * - C6: E後初回霜華の矢＆開花の会心ダメ +60% → +100%
 */
function buildGanyuV3Combos(cons: number): ComboActionDef[] {
  return (ganyu_new.getCombos ? ganyu_new.getCombos(cons) : ganyu_new.combos).map((c) => ({ ...c }));
}

export const ganyu_v3: CharacterDef = {
  ...ganyu_new,
  id: "ganyu_v3",
  name: "甘雨(v3)",
  enName: "Ganyu (v3)",
  combos: buildGanyuV3Combos(0),
  getCombos: buildGanyuV3Combos,
};
