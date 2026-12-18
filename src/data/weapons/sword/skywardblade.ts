import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isInWindows, pushWindow, rScale } from "../utils";

export const skywardblade: WeaponDef = {
  id: "skywardblade",
  name: "天空の刃",
  enName: "Skyward Blade",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/skywardblade.png",
  baseAtk: 608,
  subStat: { type: "er", value: 55.13 },
  passiveStats: (r) => ({
    cr: rScale(r, 4, 8),
  }),
  onAction: ({ time, combo, state }) => {
    // 高天を貫く牙: 元素爆発発動後12秒間「衝天の勢い」を獲得
    if (isBurstAction(combo)) {
      pushWindow(state.data, "burstWindows", time, 12);
    }
  },
  onHit: ({ time, refinement, hit, state }) => {
    // 衝天の勢い中、通常攻撃または重撃命中時に攻撃力20〜40%の物理追加ダメージ
    if (
      (hit.category === "normal" || hit.category === "charged") &&
      isInWindows(state.data, "burstWindows", time)
    ) {
      return {
        procHit: {
          label: "天空の刃(追撃)",
          category: "reaction",
          element: "physical",
          scaleStat: "atk",
          multiplier: rScale(refinement, 20, 40) / 100,
          gauge: 0,
          icdGroup: "none",
        },
      };
    }
  },
  description: "★5 基礎攻撃力608 / サブ:er 55.13 / 会心率+4〜8%、爆発後12秒間 通常・重撃命中時に攻撃力20〜40%の追加ダメ",
};
