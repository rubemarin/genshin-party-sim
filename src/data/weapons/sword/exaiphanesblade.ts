import type { WeaponDef } from "../../../types/sim";
import { isTravelerId, rPick } from "../utils";

export const exaiphanesblade: WeaponDef = {
  id: "exaiphanesblade",
  name: "星鋒の剣",
  enName: "Exaiphanes Blade",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/exaiphanesblade.webp",
  baseAtk: 608,
  subStat: { type: "cr", value: 33.08 },
  passiveStats: (r, { charId }) => {
    // 旅する者の道: 旅人装備時のみ発動。R2以上で共鳴したことのある元素1種につき会心ダメ+6%(7元素=42%)
    if (!isTravelerId(charId)) return {};
    return {
      cd: r >= 2 ? 42 : 0,
    };
  },
  onHit: ({ time, refinement, char, state, addDynamicBuff, addFlatEnergy }) => {
    // 旅人装備時、攻撃命中時に攻撃力+16/20/24/32/40%(8s) & エネルギー回復3/3/5/5/5 (5s CD, 待機中可)
    if (!isTravelerId(char.id)) return;
    const atkPct = rPick(refinement, [16, 20, 24, 32, 40]);
    const energyGain = rPick(refinement, [3, 3, 5, 5, 5]);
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
  description: "★5 基礎攻撃力608 / サブ:cr 33.08 / 旅人専用: 共鳴7元素で会心ダメ+42%(R2+)、命中時攻撃+16〜40%(8s)＆エネ+3〜5(5sCD)",
};
