import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const thewidsith: WeaponDef = {
  id: "thewidsith",
  name: "流浪楽章",
  enName: "The Widsith",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/thewidsith.webp",
  baseAtk: 510,
  subStat: { type: "cd", value: 55.13 },
  onSwapIn: ({ time, refinement, state, addBuff }) => {
    // 登場時(30s CD)、10秒間ランダムなテーマ曲を獲得:
    // ・叙唱: 攻撃+60〜120% / 詠唱: 全元素ダメ+48〜96% / 間奏曲: 熟知+240〜480
    // 決定論シミュレーターとして登場時10s間のみ3種の1/3期待値平均を付与
    const readyAt = (state.data.cdReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.cdReadyAt = time + 30;

    const atkPct = rScale(refinement, 60, 120) / 3;
    const elemDmg = rScale(refinement, 48, 96) / 3;
    const em = rScale(refinement, 240, 480) / 3;
    addBuff({
      id: "widsith-theme",
      label: `流浪楽章 (10s期待値: 攻撃+${atkPct.toFixed(0)}%/全元素+${elemDmg.toFixed(0)}%/熟知+${em.toFixed(0)})`,
      target: "self",
      start: time,
      duration: 10,
      stats: {
        atkPct,
        em,
        dmgBonus: {
          pyro: elemDmg,
          hydro: elemDmg,
          electro: elemDmg,
          cryo: elemDmg,
          dendro: elemDmg,
          anemo: elemDmg,
          geo: elemDmg,
        },
      },
    });
  },
  description: "★4 基礎攻撃力510 / サブ:cd 55.13 / 登場時10s(30sCD)ランダム曲(攻撃+60〜120% / 全元素+48〜96% / 熟知+240〜480 の1/3期待値)",
};
