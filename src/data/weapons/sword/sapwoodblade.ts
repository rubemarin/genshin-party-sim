import type { ReactionType, WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

const DENDRO_REACTIONS = new Set<ReactionType>([
  "burning",
  "quicken",
  "aggravate",
  "spread",
  "bloom",
  "lunarBloom",
  "hyperbloom",
  "burgeon",
]);

export const sapwoodblade: WeaponDef = {
  id: "sapwoodblade",
  name: "原木刀",
  enName: "Sapwood Blade",
  category: "sword",
  rarity: 4,
  icon: "assets/weapons/sapwoodblade.png",
  baseAtk: 565,
  subStat: { type: "er", value: 30.63 },
  onHit: ({ time, refinement, reaction, state, addDynamicBuff }) => {
    // フォレストサンクチュアリ: 草関連反応を起こすと20秒に1回「唯識の葉」生成。拾った出場キャラ熟知+60〜120 (12秒, 待機中発動可)
    if (!reaction || !DENDRO_REACTIONS.has(reaction)) return;
    const readyAt = (state.data.leafReadyAt as number | undefined) ?? -99;
    if (time < readyAt) return;
    state.data.leafReadyAt = time + 20;
    const em = rScale(refinement, 60, 120);
    addDynamicBuff({
      id: "sapwood-leaf",
      label: `原木刀・唯識の葉 (熟知+${em})`,
      target: "active",
      start: time + 0.3,
      duration: 12,
      stats: { em },
    });
  },
  description: "★4 基礎攻撃力565 / サブ:er 30.63 / 草関連反応で唯識の葉生成(20sCD)、拾得キャラの元素熟知+60〜120(12s)",
};
