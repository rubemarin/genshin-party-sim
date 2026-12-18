import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const thedockhandsassistant: WeaponDef = {
  id: "thedockhandsassistant",
  name: "船渠剣",
  enName: "The Dockhand's Assistant",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/thedockhandsassistant.png",
  baseAtk: 510,
  subStat: { type: "hpPct", value: 41.35 },
  onAction: ({ time, refinement, combo, hasHealer, state, addBuff, addFlatEnergy }) => {
    // 船工の唄:
    // ・治療を受ける/与えると強靭マーク付与(最大3枚, 待機中可)
    // ・スキルまたは爆発発動時(15s CD)にマーク消費で10秒間「奮起」: 1枚につき熟知+40〜80、2秒後に1枚につきエネ+2〜4回復
    if (!hasHealer) return;
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    const readyAt = (state.data.rousedReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.rousedReadyAt = time + 15;
    const stacks = 3; // ヒーラー在籍パーティで3枚蓄積想定
    const em = rScale(refinement, 40, 80) * stacks;
    const energyGain = rScale(refinement, 2, 4) * stacks;
    addBuff({
      id: "dockhand-roused",
      label: `船渠剣・奮起 (熟知+${em})`,
      target: "self",
      start: time,
      duration: 10,
      stats: { em },
    });
    addFlatEnergy(energyGain, 2.0);
  },
  description: "★4 基礎攻撃力510 / サブ:hpPct 41.35 / 治療あり時、スキル・爆発で強靭3層消費(15sCD): 熟知+120〜240(10s) & エネ+6〜12回復",
};
