import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const lumidouceelegy: WeaponDef = {
  id: "lumidouceelegy",
  name: "ルミドゥースの挽歌",
  enName: "Lumidouce Elegy",
  category: "polearm",
  rarity: 5,
  icon: "assets/weapons/lumidouceelegy.png",
  baseAtk: 608,
  subStat: { type: "cr", value: 33.08 },
  passiveStats: (r) => ({
    // 白暁の序曲: 常時攻撃力+15/19/23/27/31%
    atkPct: rScale(r, 15, 31),
  }),
  onHit: ({ time, refinement, hit, reaction, isBurning, state, addDynamicBuff }) => {
    // 装備者が敵に燃焼反応を起こす、または燃焼状態の敵に草元素ダメージを与えた後:
    // 与ダメ+18/23/28/33/38% (8s更新, 最大2層: +36/46/56/66/76%、待機中発動可)
    // ※2層到達時の12s毎エネ12〜16回復は Pass 2 事前エネルギー集計で反映
    const triggered =
      reaction === "burning" || (isBurning && hit.element === "dendro");
    if (!triggered) return;

    const prevExpire = (state.data.expireAt as number | undefined) ?? -99;
    const prevStacks = time > prevExpire ? 0 : ((state.data.stacks as number | undefined) ?? 0);
    const stacks = Math.min(2, prevStacks + 1);
    state.data.stacks = stacks;
    state.data.expireAt = time + 8;

    const dmg = rScale(refinement, 18, 38) * stacks;
    addDynamicBuff({
      id: "lumidouce-dmg",
      label: `ルミドゥースの挽歌 (${stacks}層 与ダメ+${dmg}%)`,
      target: "self",
      start: time,
      duration: 8,
      stats: { dmgBonus: { all: dmg } },
    });
  },
  description: "★5 基礎攻撃力608 / サブ:cr 33.08 / 常時攻撃+15〜31%、燃焼発動or燃焼中草ダメで8s最大2層: 与ダメ+18〜38%/層(最大+36〜76%)＆2層時12s毎エネ+12〜16(待機可)",
};
