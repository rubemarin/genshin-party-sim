import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const beyondthechrysalis: WeaponDef = {
  id: "beyondthechrysalis",
  name: "蝶の羽化",
  enName: "Beyond the Chrysalis",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/beyondthechrysalis.webp",
  baseAtk: 674,
  subStat: { type: "cd", value: 44.1 },
  onAction: ({ time, refinement, combo, state, addBuff, addFlatEnergy }) => {
    // 繭を破りし自由の舞:
    // スキルまたは爆発を発動するたびに以下の順番で1つ獲得 (退場時に効果クリア＆順番リセット)
    // 1. 忠誠の風: 会心ダメージ+56/72/88/104/120% (10s)
    // 2. 叛逆の風: 星拡散反応ダメージ+36/45/54/63/72% (10s)
    // 3. 豊穣の風: 装備者の元素エネルギー+5/5.5/6/6.5/7回復 (4s CD)
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;
    const step = ((state.data.order as number | undefined) ?? 0) % 3;
    state.data.order = step + 1;

    if (step === 0) {
      const cd = rScale(refinement, 56, 120);
      addBuff({
        id: "chrysalis-cd",
        label: `蝶の羽化・忠誠の風 (会心ダメ+${cd}%)`,
        target: "self",
        start: time,
        duration: 10,
        stats: { cd },
      });
    } else if (step === 1) {
      const swirlBonus = rScale(refinement, 36, 72);
      addBuff({
        id: "chrysalis-swirl",
        label: `蝶の羽化・叛逆の風 (星拡散+${swirlBonus}%)`,
        target: "self",
        start: time,
        duration: 10,
        stats: { stellarSwirlDmgBonus: swirlBonus },
      });
    } else {
      const energyCd = (state.data.energyReadyAt as number | undefined) ?? -99;
      if (time >= energyCd) {
        state.data.energyReadyAt = time + 4;
        addFlatEnergy(rScale(refinement, 5, 7), 0.1);
      }
    }
  },
  onSwapOut: ({ time, state, expireBuffPrefix }) => {
    // 装備者が退場すると効果をクリアし、順番をリセット
    state.data.order = 0;
    expireBuffPrefix("wpn:chrysalis-", time);
  },
  description: "★5 基礎攻撃力674 / サブ:cd 44.1 / スキル・爆発発動順に忠誠(会心ダメ+56〜120%,10s)→叛逆(星拡散+36〜72%,10s)→豊穣(エネ+5〜7,4sCD)、退場時リセット",
};
