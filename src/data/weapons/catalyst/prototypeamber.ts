import type { WeaponDef } from "../../../types/sim";

export const prototypeamber: WeaponDef = {
  id: "prototypeamber",
  name: "金珀・試作",
  enName: "Prototype Amber",
  category: "catalyst",
  rarity: 4,
  icon: "assets/weapons/prototypeamber.webp",
  baseAtk: 510,
  subStat: { type: "hpPct", value: 41.35 },
  // 炊金: 元素爆発発動後6秒間、2秒毎に元素エネルギー4〜6回復(計12〜18)＆チーム全員HP4〜6%回復
  // simulator.ts の爆発エネルギー回復イベント＆utils.ts の hasHealer / hasHpChange 判定で反映済み
  description: "★4 基礎攻撃力510 / サブ:hpPct 41.35 / 爆発後6s間2s毎にエネ4〜6(計12〜18)＆チーム全員HP4〜6%回復",
};
