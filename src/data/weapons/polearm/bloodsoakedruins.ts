import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isInWindows, pushWindow, rScale } from "../utils";

export const bloodsoakedruins: WeaponDef = {
  id: "bloodsoakedruins",
  name: "血染めの荒れ地",
  enName: "Bloodsoaked Ruins",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/bloodsoakedruins.png",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  onAction: ({ time, combo, state }) => {
    // 元素爆発を発動した後の3.5秒間、装備者が敵に与える月感電反応ダメージ+36/48/60/72/84%
    if (isBurstAction(combo)) {
      pushWindow(state.data, "burstLcWindows", time, 3.5);
    }
  },
  onHit: ({ time, refinement, hit, isOnField, isLunarChargedEvent, state }) => {
    // フリンズの複合コンボ内の特殊元素爆発(雷鳴交響曲)でも爆発発動3.5sウィンドウを更新
    if (hit.label.includes("交響曲")) {
      pushWindow(state.data, "burstLcWindows", time - 0.05, 3.5);
    }

    // 出場中に月感電反応を起こすか月感電ダメージを与えた後、6秒間「荒れ地の鎮魂歌」: 会心ダメ+28/35/42/49/56%
    // ※14s毎のエネルギー12〜16回復は Pass 2 事前エネルギー集計で反映
    if (isOnField && isLunarChargedEvent) {
      state.data.requiemUntil = time + 6.0;
    }

    const inBurstLc = isInWindows(state.data, "burstLcWindows", time);
    const inRequiem = time <= ((state.data.requiemUntil as number | undefined) ?? -99);

    if (inBurstLc || inRequiem) {
      return {
        bonusStats: {
          ...(inBurstLc ? { reactionDmgBonus: { lunarCharged: rScale(refinement, 36, 84) } } : {}),
          ...(inRequiem ? { cd: rScale(refinement, 28, 56) } : {}),
        },
      };
    }
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / 爆発後3.5s月感電+36〜84%、月感電発動後6s会心ダメ+28〜56%＆14s毎エネ+12〜16",
};
