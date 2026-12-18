import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const staffofhoma: WeaponDef = {
  id: "staffofhoma",
  name: "護摩の杖",
  enName: "Staff of Homa",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/staffofhoma.webp",
  baseAtk: 608,
  subStat: { type: "cd", value: 66.15 },
  passiveStats: (r) => ({
    // 羈束なき朱赤の蝶: 常時HP+20/25/30/35/40%
    hpPct: rScale(r, 20, 40),
  }),
  convertStats: (r, stats, ctx) => {
    // キャラクターのHP上限の0.8/1.0/1.2/1.4/1.6%分、攻撃力がアップ
    // さらにHPが50%未満の時(ヒーラー不在の自傷編成:胡桃・魈・久岐忍・フリーナ自傷)、攻撃力がさらにHP上限の1.0/1.2/1.4/1.6/1.8%分アップ
    const baseRate = rScale(r, 0.8, 1.6) / 100;
    const lowHpRate = ctx.isLowHp ? rScale(r, 1.0, 1.8) / 100 : 0;
    return {
      atkFlat: stats.maxHp * (baseRate + lowHpRate),
    };
  },
  onHit: ({ refinement, stats, isLowHp, charHpPct }) => {
    // 実戦闘中のHP%によるリアルタイム補正（被弾・初期HP等で50%未満になったら追加変換ON、回復で50%以上になったらOFF）
    const runtimeLowHp = charHpPct < 50 - 1e-6;
    if (runtimeLowHp === isLowHp) return;
    const delta = (stats.hp * rScale(refinement, 1.0, 1.8)) / 100;
    return {
      bonusStats: {
        atkFlat: runtimeLowHp ? delta : -delta,
      },
    };
  },
  description: "★5 基礎攻撃力608 / サブ:cd 66.15 / HP+20〜40%、HP上限の0.8〜1.6%を攻撃力加算(HP50%未満時はさらに+1.0〜1.8%)",
};
