import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const fruitfulhook: WeaponDef = {
  id: "fruitfulhook",
  name: "実りの鉤鉈",
  enName: "Fruitful Hook",
  category: "claymore",
  rarity: 4,
  icon: "assets/weapons/fruitfulhook.png",
  baseAtk: 565,
  subStat: { type: "atkPct", value: 27.56 },
  passiveStats: (r) => ({
    // 落枝の重さ: 落下攻撃の会心率+16/20/24/28/32% (落下攻撃限定)
    categoryCr: { plunge: rScale(r, 16, 32) },
  }),
  onHit: ({ time, refinement, hit, addDynamicBuff }) => {
    // 落下攻撃が敵に命中した後10秒間、通常攻撃・重撃・落下攻撃ダメージ+16/20/24/28/32%
    if (hit.category === "plunge") {
      const dmg = rScale(refinement, 16, 32);
      addDynamicBuff({
        id: "fruitfulhook-dmg",
        label: `実りの鉤鉈 (通常/重撃/落下+${dmg}%)`,
        target: "self",
        start: time + 0.001, // 命中「後」のヒットから適用
        duration: 10,
        stats: {
          dmgBonus: {
            normal: dmg,
            charged: dmg,
            plunge: dmg,
          },
        },
      });
    }
  },
  description: "★4 基礎攻撃力565 / サブ:atkPct 27.56 / 落下会心率+16〜32%、落下命中後10s通常・重撃・落下ダメ+16〜32%",
};
