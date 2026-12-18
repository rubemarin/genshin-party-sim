import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const verdict: WeaponDef = {
  id: "verdict",
  name: "裁断",
  enName: "Verdict",
  category: "claymore",
  rarity: 5,
  icon: "assets/weapons/verdict.png",
  baseAtk: 674,
  subStat: { type: "cr", value: 22.05 },
  passiveStats: (r) => ({
    // 千の黄昏と暁の誓約: 常時攻撃力+20/25/30/35/40%
    atkPct: rScale(r, 20, 40),
  }),
  onPartyHit: ({ time, reaction, isLunarCrystallize, state }) => {
    // チーム内キャラが結晶の欠片獲得(結晶反応)または月結晶反応(1s CD)を起こすと「契印」+1枚 (15s, 最大2枚)
    // スキルダメージ命中から0.2s後に全消費済みなら先にリセット
    const consumeAt = (state.data.consumeAt as number | undefined) ?? Infinity;
    if (time >= consumeAt) {
      state.data.seals = 0;
      state.data.sealsExpireAt = -99;
      state.data.consumeAt = Infinity;
    }

    let gained = false;
    if (reaction === "crystallize") {
      gained = true;
    } else if (isLunarCrystallize) {
      const lcrReadyAt = (state.data.lcrReadyAt as number | undefined) ?? -99;
      if (time >= lcrReadyAt) {
        state.data.lcrReadyAt = time + 1.0;
        gained = true;
      }
    }

    if (gained) {
      const expireAt = (state.data.sealsExpireAt as number | undefined) ?? -99;
      const cur = time > expireAt ? 0 : ((state.data.seals as number | undefined) ?? 0);
      state.data.seals = Math.min(2, cur + 1);
      state.data.sealsExpireAt = time + 15;
    }
  },
  onHit: ({ time, refinement, hit, state }) => {
    const consumeAt = (state.data.consumeAt as number | undefined) ?? Infinity;
    if (time >= consumeAt) {
      state.data.seals = 0;
      state.data.sealsExpireAt = -99;
      state.data.consumeAt = Infinity;
    }

    if (hit.category !== "skill") return;
    const expireAt = (state.data.sealsExpireAt as number | undefined) ?? -99;
    const seals = time > expireAt ? 0 : ((state.data.seals as number | undefined) ?? 0);
    if (seals <= 0) return;

    // 装備者の元素スキルダメージ命中から0.2秒後に契印をすべて消費
    if ((state.data.consumeAt as number | undefined) === undefined || (state.data.consumeAt as number) === Infinity) {
      state.data.consumeAt = time + 0.2;
    }

    const perSeal = rScale(refinement, 18, 36);
    return {
      bonusStats: {
        dmgBonus: { skill: perSeal * seals },
      },
    };
  },
  description: "★5 基礎攻撃力674 / サブ:cr 22.05 / 常時攻撃+20〜40%、チーム結晶/月結晶で契印獲得(15s最大2枚): スキルダメ+18〜36%/枚(スキル命中0.2s後消費)",
};
