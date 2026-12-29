import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { keqing_new } from "./keqing_new";

/**
 * 刻晴(v3) (Keqing - Ver.7.4 β V3 啓玄・顕陽 強化版) ★5 雷 / 片手剣
 * V2 → V3 変更点:
 * - 大合儀: 通常・重撃 1.15倍 → 1.5倍 (スキル・爆発 1.25倍維持)
 * - C1: 雷痕付与後10sの雷ダメバフ +15% → +30%
 * - C6: 通常/重撃/スキル/爆発の各会心ダメ +6% → +12% (最大+24% → +48%)
 */
function buildKeqingV3Combos(cons: number): ComboActionDef[] {
  return (keqing_new.getCombos ? keqing_new.getCombos(cons) : keqing_new.combos).map((c) => ({ ...c }));
}

export const keqing_v3: CharacterDef = {
  ...keqing_new,
  id: "keqing_v3",
  name: "刻晴(v3)",
  enName: "Keqing (v3)",
  passive: ({ slot }) => ({
    atkPct: slot.constellation >= 4 ? 25 : 0,
    dmgBonus: { electro: slot.constellation >= 6 ? 24 : 0 },
    cd: slot.constellation >= 6 ? 48 : 0,
  }),
  combos: buildKeqingV3Combos(0),
  getCombos: buildKeqingV3Combos,
};
