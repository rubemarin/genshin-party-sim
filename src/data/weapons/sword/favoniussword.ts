import type { WeaponDef } from "../../../types/sim";

export const favoniussword: WeaponDef = {
  id: "favoniussword",
  name: "西風剣",
  enName: "Favonius Sword",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/favoniussword.png",
  baseAtk: 454,
  subStat: { type: "er", value: 61.25 },
  favonius: true,
  description: "★4 基礎攻撃力454 / サブ:er 61.25 / 会心発生時、無色元素粒子を3個生成 (CD 12〜6s)",
};
