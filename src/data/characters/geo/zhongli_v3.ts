import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { zhongli_new } from "./zhongli_new";

/**
 * 鍾離(v3) (Zhongli - Ver.7.4 β V3 啓玄・顕陽＆洞陰 強化版) ★5 岩 / 長柄武器
 * V2 → V3 変更点:
 * - 小合儀 天星: 岩柱1本生成 + 他璃月1/2/3名でHP上限49%/59%/69%加算
 * - 小合儀 天極共鳴の耐性ダウン: HP1000毎 0.25% → 0.5%、上限 10% → 17.5% (HP35,000で最大)
 * - 大合儀: シールド強化+25% → 鍾離＋啓玄キャラ全員 HP上限+25%
 * - C1: E回数+1削除、岩柱2本以上の天極共鳴 1.30倍 → 1.39倍
 * - C2: 小合儀中 天星で岩柱もう1本生成
 * - C6: 小合儀中は2凸与ダメ+50%に加え 会心ダメ+80% を追加
 */
function buildZhongliV3Combos(cons: number): ComboActionDef[] {
  return (zhongli_new.getCombos ? zhongli_new.getCombos(cons) : zhongli_new.combos).map((c) => {
    if (c.id === "e") {
      return {
        ...c,
        cooldown: 4, // V3: C1のE回数+1削除
        name: "地心・一回押し (28.8% + 共鳴×6 + V3小合儀天極共鳴&全耐性最大-17.5%)",
      };
    }
    if (c.id === "he") {
      return {
        ...c,
        cooldown: 12, // V3: C1のE回数+1削除
        name: "地心・長押し (玉璋シールド全耐性-20% + 共鳴×6 + V3小合儀天極共鳴&耐性最大-17.5%)",
      };
    }
    return { ...c };
  });
}

export const zhongli_v3: CharacterDef = {
  ...zhongli_new,
  id: "zhongli_v3",
  name: "鍾離(v3)",
  enName: "Zhongli (v3)",
  combos: buildZhongliV3Combos(0),
  getCombos: buildZhongliV3Combos,
};
