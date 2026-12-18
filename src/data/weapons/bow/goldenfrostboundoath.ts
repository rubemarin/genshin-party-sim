import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

/**
 * 霜契の金枝 (Golden Frostbound Oath) ★5 弓
 * 公式仕様 (kqmsim goldenfrostboundoath.go):
 * - 常時: 防御力+16/20/24/28/32%。
 * - 装備者の元素スキルまたは月結晶攻撃が敵に命中すると（待機中可）、6秒間「霜妖精の加護」を獲得:
 *   装備者の岩元素ダメージ+40/50/60/70/80%、月結晶反応ダメージ+40/50/60/70/80%。
 * - 「霜妖精の加護」継続中、近くに月籠（月結晶反応で生成）が存在する時、
 *   装備者以外のチーム全員の岩元素ダメージ+20/25/30/35/40%、月結晶反応ダメージ+20/25/30/35/40%。
 */
export const goldenfrostboundoath: WeaponDef = {
  id: "goldenfrostboundoath",
  name: "霜契の金枝",
  enName: "Golden Frostbound Oath",
  category: "bow",
  rarity: 5,
  icon: "assets/weapons/goldenfrostboundoath.png",
  baseAtk: 542,
  subStat: { type: "cd", value: 88.2 },
  passiveStats: (r) => ({
    defPct: rScale(r, 16, 32),
  }),
  onPartyHit: ({ time, hit, isLunarCrystallize, refinement, state, hasConstructWithin, addDynamicBuff }) => {
    if (!isLunarCrystallize && hit.lunarType !== "crystallize") return;
    // すでに霜妖精の加護がアクティブかつプレイヤーから16m以内に月籠が存在すればチームバフを付与
    const favorEnd = (state.data.favorEnd as number | undefined) ?? -1;
    if (time < favorEnd && hasConstructWithin("moondrift", 16)) {
      const teamBonus = rScale(refinement, 20, 40);
      addDynamicBuff({
        id: "goldenfrost-team",
        label: `霜契の金枝 チーム(岩/月結晶+${teamBonus.toFixed(0)}%)`,
        target: "party",
        start: time,
        duration: favorEnd - time,
        dynamic: ({ sourceSlot, targetSlot }) =>
          sourceSlot.charId === targetSlot.charId
            ? {}
            : {
                dmgBonus: { geo: teamBonus },
                reactionDmgBonus: { lunarCrystallize: teamBonus },
              },
      });
    }
  },
  onHit: ({ time, hit, reaction, refinement, state, hasConstructWithin, addDynamicBuff }) => {
    const isLcr = hit.lunarType === "crystallize" || reaction === "lunarCrystallize";
    if (hit.category !== "skill" && !isLcr) return;

    const selfBonus = rScale(refinement, 40, 80);
    const favorEnd = time + 6;
    state.data.favorEnd = favorEnd;

    addDynamicBuff({
      id: "goldenfrost-self",
      label: `霜契の金枝 霜妖精の加護(岩/月結晶+${selfBonus.toFixed(0)}%)`,
      target: "self",
      start: time + 0.001,
      duration: 6,
      stats: {
        dmgBonus: { geo: selfBonus },
        reactionDmgBonus: { lunarCrystallize: selfBonus },
      },
    });

    if (hasConstructWithin("moondrift", 16)) {
      const teamBonus = rScale(refinement, 20, 40);
      addDynamicBuff({
        id: "goldenfrost-team",
        label: `霜契の金枝 チーム(岩/月結晶+${teamBonus.toFixed(0)}%)`,
        target: "party",
        start: time,
        duration: 6,
        dynamic: ({ sourceSlot, targetSlot }) =>
          sourceSlot.charId === targetSlot.charId
            ? {}
            : {
                dmgBonus: { geo: teamBonus },
                reactionDmgBonus: { lunarCrystallize: teamBonus },
              },
      });
    }
  },
  description:
    "★5 基礎攻撃力542 / サブ:会心ダメ88.2%。防御力+16〜32%。スキル・月結晶命中後6秒間、自身の岩・月結晶ダメ+40〜80%。月籠存在時は自身以外の味方の岩・月結晶ダメ+20〜40%。",
};
