import type { WeaponDef } from "../../../types/sim";

export const favoniuslance: WeaponDef = {
  id: "favoniuslance",
  name: "西風長槍",
  enName: "Favonius Lance",
  category: "polearm",
  rarity: 4,
  icon: "assets/weapons/favoniuslance.png",
  baseAtk: 565,
  subStat: { type: "er", value: 30.63 },
  favonius: true,
  description: "★4 基礎攻撃力565 / サブ:er 30.63 / 会心発生時、無色元素粒子を3個生成",
};
