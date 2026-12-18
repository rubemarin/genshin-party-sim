import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const deathmatch: WeaponDef = {
  id: "deathmatch",
  name: "死闘の槍",
  enName: "Deathmatch",
  category: "polearm",
  rarity: 4,
  icon: "assets/weapons/deathmatch.webp",
  baseAtk: 454,
  subStat: { type: "cr", value: 36.75 },
  passiveStats: (r, ctx) => {
    // 剣闘士: 周囲に敵が2体以上いる時、攻撃力+16〜32%・防御力+16〜32%。2体未満(単体)の時、攻撃力+24〜48%
    if ((ctx.enemyCount ?? 1) >= 2) {
      const val = rScale(r, 16, 32);
      return { atkPct: val, defPct: val };
    }
    return { atkPct: rScale(r, 24, 48) };
  },
  description: "★4 基礎攻撃力454 / サブ:cr 36.75 / 敵単体時:攻撃+24〜48%、敵2体以上時:攻撃+16〜32%・防御+16〜32%",
};
