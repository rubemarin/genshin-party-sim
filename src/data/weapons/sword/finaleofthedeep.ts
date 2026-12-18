import type { WeaponDef } from "../../../types/sim";
import { isSkillAction, rScale } from "../utils";

export const finaleofthedeep: WeaponDef = {
  id: "finaleofthedeep",
  name: "海淵のフィナーレ",
  enName: "Finale of the Deep",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/finaleofthedeep.png",
  baseAtk: 565,
  subStat: { type: "atkPct", value: 27.56 },
  onAction: ({ time, refinement, combo, hasHealer, state, addBuff }) => {
    // 最後の崇高:
    // ・元素スキル発動時、攻撃力+12〜24%(15s)
    // ・HP上限25%の命の契約付与(10s CD)。回復手段がある場合のみ契約解除時にクリア数値の2.4〜4.8%分の固定攻撃力(上限150〜300, 15s)
    if (!isSkillAction(combo)) return;
    const atkPct = rScale(refinement, 12, 24);
    addBuff({
      id: "finaleofthedeep-atk",
      label: `海淵のフィナーレ (攻撃力+${atkPct}%)`,
      target: "self",
      start: time,
      duration: 15,
      stats: { atkPct },
    });

    if (hasHealer) {
      const bolCd = (state.data.bolReadyAt as number | undefined) ?? -99;
      if (time >= bolCd) {
        state.data.bolReadyAt = time + 10;
        const rate = rScale(refinement, 0.024, 0.048);
        const cap = rScale(refinement, 150, 300);
        addBuff({
          id: "finaleofthedeep-bol",
          label: `海淵のフィナーレ (契約解除 固定攻撃)`,
          target: "self",
          start: time + 0.5,
          duration: 15,
          dynamic: ({ sourceStats }) => ({
            atkFlat: Math.min(cap, sourceStats.hp * 0.25 * rate),
          }),
        });
      }
    }
  },
  description: "★4 基礎攻撃力565 / サブ:atkPct 27.56 / スキル後15s攻撃+12〜24%、ヒーラー等で命の契約解除時に固定攻撃力+最大150〜300(15s)",
};
