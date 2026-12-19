import type { WeaponDef } from "../../../types/sim";
import { isTravelerId } from "../utils";

export const exaiphanesblade: WeaponDef = {
  id: "exaiphanesblade",
  name: "星鋒の剣",
  enName: "Exaiphanes Blade",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/exaiphanesblade.webp",
  baseAtk: 608,
  subStat: { type: "cr", value: 33.08 },
  passiveStats: (_r, { charId }) => {
    // 旅する者の道 (常時R5計算): 旅人装備時のみ発動。共鳴7元素で会心ダメ+42%
    if (!isTravelerId(charId)) return {};
    return {
      cd: 42,
    };
  },
  onHit: ({ time, char, state, addDynamicBuff, addFlatEnergy }) => {
    // 常時R5計算: 旅人装備時、攻撃命中時に攻撃力+40%(8s) & エネルギー回復+5 (5s CD, 待機中可)
    if (!isTravelerId(char.id)) return;
    const atkPct = 40;
    const energyGain = 5;
    const readyAt = (state.data.procCd as number | undefined) ?? -99;
    if (time >= readyAt) {
      state.data.procCd = time + 5;
      addDynamicBuff({
        id: "exaiphanes-atk",
        label: `星鋒の剣 (攻撃力+${atkPct}%)`,
        target: "self",
        start: time,
        duration: 8,
        stats: { atkPct },
      });
      addFlatEnergy(energyGain, 0.05, `${char.name} 星鋒の剣`);
    }
  },
  description: "★5 基礎攻撃力608 / サブ:cr 33.08 / 常時R5計算・旅人専用: 共鳴7元素で会心ダメ+42%、命中時攻撃+40%(8s)＆エネ+5(5sCD)",
};
