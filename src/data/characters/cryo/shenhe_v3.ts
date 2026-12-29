import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { hasShogogi } from "../../weapons/utils";
import { shenhe_new } from "./shenhe_new";

/**
 * 申鶴(v3) (Shenhe - Ver.7.4 β V3 啓玄・洞陰 強化版) ★5 氷 / 長柄武器
 * V2 → V3 変更点:
 * - A4 縛霊通真法印: 全攻撃ダメバフ +15% → +35% (C2+小合儀: +60% → +80%)
 * - 大合儀: 申鶴自身の攻撃力 +30% → +50%
 * - C6: 小合儀中に氷翎発動でその攻撃の会心ダメ +70% → +80%
 */
function buildShenheV3Combos(cons: number): ComboActionDef[] {
  return (shenhe_new.getCombos ? shenhe_new.getCombos(cons) : shenhe_new.combos).map((c) => {
    if ((c.id === "e" || c.id === "he") && c.buffs) {
      return {
        ...c,
        name:
          c.id === "e"
            ? "仰霊威召将役呪・一回押し (氷翎5/7回 + V3全攻撃ダメ+35%/C2小合儀+80% + 氷粒子3)"
            : "仰霊威召将役呪・長押し (氷翎7/10回 + V3全攻撃ダメ+35%/C2小合儀+80% + 氷粒子4)",
        buffs: c.buffs.map((b) =>
          b.id === "shenhe-new-a4"
            ? {
                ...b,
                label: "申鶴(v3) A4: 全攻撃種別ダメ+35% (C2小合儀+80%)",
                dynamic: ({ sourceSlot, partySlots }: { sourceSlot: { constellation: number }; partySlots?: { charId: string }[] }) => {
                  const bonus = sourceSlot.constellation >= 2 && hasShogogi(partySlots as never) ? 80 : 35;
                  return {
                    dmgBonus: {
                      normal: bonus,
                      charged: bonus,
                      plunge: bonus,
                      skill: bonus,
                      burst: bonus,
                    },
                  };
                },
              }
            : b,
        ),
      };
    }
    return { ...c };
  });
}

export const shenhe_v3: CharacterDef = {
  ...shenhe_new,
  id: "shenhe_v3",
  name: "申鶴(v3)",
  enName: "Shenhe (v3)",
  combos: buildShenheV3Combos(0),
  getCombos: buildShenheV3Combos,
};
