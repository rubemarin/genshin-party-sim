import type { WeaponDef } from "../../../types/sim";

export const thrillingtalesofdragonslayers: WeaponDef = {
  id: "thrillingtalesofdragonslayers",
  name: "龍殺しの英傑譚",
  enName: "Thrilling Tales of Dragon Slayers",
  category: "catalyst",
  rarity: 3,
  icon: "assets/weapons/thrillingtalesofdragonslayers.png",
  baseAtk: 401,
  subStat: { type: "hpPct", value: 35.19 },
  // 伝承: キャラ切替時(20s CD)、次に登場するキャラの攻撃力+24/30/36/42/48% (10s)
  // simulator.ts のキャラ切替ロジックで厳密処理済み
  description: "★3 基礎攻撃力401 / サブ:hpPct 35.19 / キャラ切替時、次に登場するキャラの攻撃力+24〜48%(10s, CD20s)",
};
