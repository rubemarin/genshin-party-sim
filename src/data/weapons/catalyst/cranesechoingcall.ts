import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const cranesechoingcall: WeaponDef = {
  id: "cranesechoingcall",
  name: "鶴鳴の余韻",
  enName: "Crane's Echoing Call",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/cranesechoingcall.png",
  baseAtk: 741,
  subStat: { type: "atkPct", value: 16.54 },
  onHit: ({ time, refinement, hit, addDynamicBuff }) => {
    // 雲笈の真言: 装備者の落下攻撃が敵に命中した時、20秒間チーム全員の落下攻撃ダメ+28/41/54/67/80%
    // ※チーム内落下攻撃命中時0.7s毎のエネルギー2.5〜3.5回復は Pass 2 事前集計で反映
    if (hit.category !== "plunge") return;
    const plungeDmg = rScale(refinement, 28, 80);
    addDynamicBuff({
      id: "crane-plunge",
      label: `鶴鳴の余韻 (チーム落下ダメ+${plungeDmg}%)`,
      target: "party",
      start: time,
      duration: 20,
      stats: { dmgBonus: { plunge: plungeDmg } },
    });
  },
  description: "★5 基礎攻撃力741 / サブ:atkPct 16.54 / 装備者の落下命中で20sチーム落下ダメ+28〜80%、味方落下命中で0.7s毎エネ+2.5〜3.5回復",
};
