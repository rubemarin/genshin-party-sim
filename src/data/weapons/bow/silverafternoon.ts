import type { WeaponDef } from "../../../types/sim";
import { createSilverdawnWeapon } from "./silverdawn";

/**
 * 白銀の午後 (Silverdawn 旧訳エイリアス) ★5 弓
 * 白銀の夜明けと完全同一仕様。
 */
export const silverafternoon: WeaponDef = createSilverdawnWeapon({
  id: "silverafternoon",
  name: "白銀の午後",
  icon: "assets/weapons/silverafternoon.webp",
  description:
    "★5 基礎攻撃力674 / サブ:会心ダメ44.1%。白銀の夜明け（旧訳表記）。スキル・爆発後6秒間（星反応で+3秒延長×最大8回）攻撃力+40〜88%＆星反応会心ダメ+40〜88%、15秒毎にエネルギー+10〜12回復。",
});
