import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const athameartis: WeaponDef = {
  id: "athameartis",
  name: "黒蝕",
  enName: "Athame Artis",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/athameartis.webp",
  baseAtk: 608,
  subStat: { type: "cr", value: 33.08 },
  passiveStats: (r) => ({
    // 白日の王の灼光: 元素爆発の会心ダメージ+16〜32%（爆発限定！）
    categoryCd: { burst: rScale(r, 16, 32) },
  }),
  onHit: ({ time, refinement, hit, hasHexerei, addDynamicBuff }) => {
    // 元素爆発が敵に命中すると「白昼の刃」(3s, 待機中可):
    // ・装備者攻撃力+20〜40%、装備者を除く出場キャラ攻撃力+16〜32%
    // ・魔導秘儀(魔導キャラ2人以上)時は+75%強化 → 装備者+35〜70%、他出場キャラ+28〜56%
    if (hit.category !== "burst") return;
    const mult = hasHexerei ? 1.75 : 1.0;
    const selfAtk = rScale(refinement, 20, 40) * mult;
    const activeAllyAtk = rScale(refinement, 16, 32) * mult;

    addDynamicBuff({
      id: "athameartis-self",
      label: `黒蝕・白昼の刃 (自身攻撃+${selfAtk}%)`,
      target: "self",
      start: time,
      duration: 3,
      stats: { atkPct: selfAtk },
    });
    addDynamicBuff({
      id: "athameartis-ally",
      label: `黒蝕・白昼の刃 (他出場キャラ攻撃+${activeAllyAtk}%)`,
      target: "active",
      start: time,
      duration: 3,
      dynamic: ({ sourceSlot, targetSlot }) =>
        sourceSlot.charId === targetSlot.charId ? {} : { atkPct: activeAllyAtk },
    });
  },
  description: "★5 基礎攻撃力608 / サブ:cr 33.08 / 爆発会心ダメ+16〜32%、爆発命中3s自身攻撃+20〜40%・他出場キャラ+16〜32%(魔導秘儀時×1.75で+35〜70%/+28〜56%)",
};
