import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const vernaltide: WeaponDef = {
  id: "vernaltide",
  name: "ヴァーナル・タイド",
  enName: "Torrents of Spring",
  category: "claymore",
  rarity: 5,
  icon: "assets/weapons/vernaltide.webp",
  baseAtk: 741,
  subStat: { type: "atkPct", value: 16.5 },
  passiveStats: (r) => ({
    // 常時: 装備者の攻撃力+16/20/24/28/32%
    atkPct: rScale(r, 16, 32),
  }),
  onHit: ({ time, refinement, hit, isStellarConductEvent, state, addDynamicBuff }) => {
    // 砕波の雷鳴 (Wavebreaking Thunder):
    // ・雷元素攻撃命中時(待機中可): 15s間「従者の節度」を獲得し、フィールド上キャラの星電導反応ダメ+20〜40%
    // ・「従者の節度」継続中に装備者が星電導を起こすか星電導扱いダメージを与えた時(待機中可):
    //   15s間、装備者の攻撃力さらに+16〜32%、フィールド上キャラの星電導反応ダメさらに+20〜40%
    if (hit.element === "electro") {
      state.data.measureUntil = time + 15;
      const baseStellar = rScale(refinement, 20, 40);
      addDynamicBuff({
        id: "vernaltide-measure",
        label: `ヴァーナル・タイド (出場キャラ星電導+${baseStellar}%)`,
        target: "active",
        start: time,
        duration: 15,
        stats: { stellarConductDmgBonus: baseStellar },
      });
    }

    const measureUntil = (state.data.measureUntil as number | undefined) ?? -99;
    if (isStellarConductEvent && time <= measureUntil) {
      const extraAtk = rScale(refinement, 16, 32);
      const extraStellar = rScale(refinement, 20, 40);
      addDynamicBuff({
        id: "vernaltide-enh-self",
        label: `ヴァーナル・タイド・強化 (攻撃力+${extraAtk}%)`,
        target: "self",
        start: time,
        duration: 15,
        stats: { atkPct: extraAtk },
      });
      addDynamicBuff({
        id: "vernaltide-enh-active",
        label: `ヴァーナル・タイド・強化 (出場キャラ星電導+${extraStellar}%)`,
        target: "active",
        start: time,
        duration: 15,
        stats: { stellarConductDmgBonus: extraStellar },
      });
    }
  },
  description: "★5 基礎攻撃力741 / サブ:atkPct 16.5 / 常時攻撃+16〜32%、雷命中で15s出場キャラ星電導+20〜40%、星電導連動でさらに攻撃+16〜32%＆出場キャラ星電導+20〜40%(待機可)",
};
