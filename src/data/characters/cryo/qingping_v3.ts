import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { qingping } from "./qingping";

/**
 * 青枰(v3) (Qingping - Ver.7.4 β V3) ★4 氷 / 法器 / 啓玄・洞陰
 * V2 → V3 変更点:
 * - A1 知幾: 1層あたり +4% → +5% (大合儀の他啓玄キャラ付与は 75% → 60% のため味方は +3%/層維持)
 * - A4 撃蒙: 爆発後初回提子攻撃への加算ダメージ 444% → 600% ATK (スキルダメ扱い明記)
 */
function buildQingpingV3Combos(cons: number): ComboActionDef[] {
  return (qingping.getCombos ? qingping.getCombos(cons) : qingping.combos).map((c) => ({ ...c }));
}

export const qingping_v3: CharacterDef = {
  ...qingping,
  id: "qingping_v3",
  name: "青枰(v3)",
  enName: "Qingping (v3)",
  combos: buildQingpingV3Combos(0),
  getCombos: buildQingpingV3Combos,
};
