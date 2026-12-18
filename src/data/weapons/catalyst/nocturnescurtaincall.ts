import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const nocturnescurtaincall: WeaponDef = {
  id: "nocturnescurtaincall",
  name: "帷の間の夜曲",
  enName: "Nocturne's Curtain Call",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/nocturnescurtaincall.png",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    // 十字路のバラッド: 常時HP上限+10/12/14/16/18%
    hpPct: rScale(r, 10, 18),
  }),
  onHit: ({ time, refinement, isLunarEvent, addDynamicBuff }) => {
    // 月反応を起こすか月反応ダメージを与えた時(待機中可):
    // 12s間「豊饒の海の聖酒」獲得: HP上限さらに+14/16/18/20/22%、月反応の会心ダメ+60/80/100/120/140%
    // ※18s毎のエネルギー14〜18回復は Pass 2 事前集計で反映
    if (!isLunarEvent) return;
    const hpPct = rScale(refinement, 14, 22);
    const lunarCd = rScale(refinement, 60, 140);
    addDynamicBuff({
      id: "nocturne-wine",
      label: `帷の間の夜曲 (HP+${hpPct}%・月反応CD+${lunarCd}%)`,
      target: "self",
      start: time,
      duration: 12,
      stats: {
        hpPct,
        categoryCd: { lunar: lunarCd },
      },
    });
  },
  description: "★5 基礎攻撃力542 / サブ:cd 88.2 / 常時HP+10〜18%、月反応発動・命中で12s HPさらに+14〜22%・月反応会心ダメ+60〜140%＆18s毎エネ+14〜18(待機可)",
};
