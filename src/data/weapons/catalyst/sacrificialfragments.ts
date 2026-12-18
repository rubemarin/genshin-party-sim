import type { WeaponDef } from "../../../types/sim";

export const sacrificialfragments: WeaponDef = {
  id: "sacrificialfragments",
  name: "祭礼の断片",
  enName: "Sacrificial Fragments",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/sacrificialfragments.png",
  baseAtk: 454,
  subStat: { type: "em", value: 220.51 },
  // 落ち着き: スキル命中時40〜80%の確率でCTリセット(30〜16s CD) → simulator.ts の isSacrificial で粒子生成1.8倍反映
  description: "★4 基礎攻撃力454 / サブ:em 220.51 / スキル命中時確率でCTリセット(粒子生成量1.8倍反映)",
};
