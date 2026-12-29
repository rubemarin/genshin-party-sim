import type { CharacterDef, ComboActionDef } from "../../../types/sim";
import { hasShogogi, isKeidouCharId } from "../../weapons/utils";
import { hutao_new } from "./hutao_new";

/**
 * 胡桃(v3) (Hu Tao - Ver.7.4 β V3 啓玄・顕陽 強化版) ★5 炎 / 長柄武器
 * V2 → V3 変更点:
 * - 小合儀 冥蝶の舞倍率: 通常 1.75倍 → 1.5倍 / 重撃 1.10倍 → 1.05倍
 * - C1: 小合儀中の通常・重撃ダメバフ +33% → +20%
 * - C1 蝶影: 上限 4層 → 3層 (1層+30%ATK、3層時さらに+310%ATK = 計+400%ATK、通常3回で最大発動)
 */
function buildHuTaoV3Combos(cons: number): ComboActionDef[] {
  const base = (hutao_new.getCombos ? hutao_new.getCombos(cons) : hutao_new.combos).map((c) => {
    if (c.id === "e" && c.buffs) {
      return {
        ...c,
        buffs: c.buffs.map((b) =>
          b.id === "hutao-new-a1-after"
            ? {
                ...b,
                label: "胡桃(v3) A1: 冥蝶の舞終了後 他キャラCR+12% (8s)",
                dynamic: ({ targetSlot }: { targetSlot: { charId: string } }) =>
                  targetSlot.charId !== "hutao_v3" ? { cr: 12 } : {},
              }
            : b.id === "hutao-new-a1-during"
              ? {
                  ...b,
                  label: "胡桃(v3) A1: 冥蝶の舞中 全啓導キャラCR+12%",
                  dynamic: ({ targetSlot }: { targetSlot: { charId: string } }) =>
                    isKeidouCharId(targetSlot.charId) ? { cr: 12 } : {},
                }
              : b,
        ),
      };
    }
    return { ...c };
  });

  const n3cd: ComboActionDef = {
    id: "n3cd",
    shortLabel: "N3Cd",
    name: "N3→重撃→ダッシュ (1.35s / V3 C1蝶影3層満額溜め+蒸発重撃)",
    kind: "charged",
    duration: 1.35,
    hits: [
      { offset: 0.2, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na" },
      { offset: 0.383, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na" },
      { offset: 0.716, label: "胡桃 N3", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.0892, gauge: 1, icdGroup: "hutao-na" },
      { offset: 0.986, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none" },
    ],
  };

  const idx = base.findIndex((c) => c.id === "n2cd");
  if (idx >= 0) {
    base.splice(idx + 1, 0, n3cd);
  } else {
    base.push(n3cd);
  }
  return base;
}

export const hutao_v3: CharacterDef = {
  ...hutao_new,
  id: "hutao_v3",
  name: "胡桃(v3)",
  enName: "Hu Tao (v3)",
  passive: ({ stats, slot, partySlots }) => {
    const rate = slot.constellation >= 3 ? 0.0715 : 0.0626;
    const shogogi = hasShogogi(partySlots);
    return {
      atkFlat: Math.min(stats.baseAtk * 4, stats.hp * rate),
      dmgBonus: {
        pyro: 44,
        ...(shogogi && slot.constellation >= 1 ? { normal: 20, charged: 20 } : {}),
      },
      ...(shogogi ? { independentMult: { normal: 1.5, charged: 1.05 } } : {}),
      ...(slot.constellation >= 2
        ? {
            flatDmg: {
              skill: stats.hp * 0.1,
              ...(shogogi ? { normal: stats.hp * 0.03, charged: stats.hp * 0.0333 } : {}),
            },
          }
        : {}),
    };
  },
  combos: buildHuTaoV3Combos(0),
  getCombos: buildHuTaoV3Combos,
};
