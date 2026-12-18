import type { WeaponDef } from "../../../types/sim";
import { isBurstAction, isSkillAction, rScale } from "../utils";

export const vividnotions: WeaponDef = {
  id: "vividnotions",
  name: "ヴィヴィッド・ハート",
  enName: "Vivid Notions",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/vividnotions.png",
  baseAtk: 674,
  subStat: { type: "cd", value: 44.1 },
  passiveStats: (r) => ({
    // 虹落の願い: 常時攻撃力+28/35/42/49/56%
    atkPct: rScale(r, 28, 56),
  }),
  onAction: ({ time, combo, state }) => {
    // 元素スキルまたは元素爆発発動で15s「暮光の輝彩」(落下限定CD+40〜80%)
    if (isSkillAction(combo) || isBurstAction(combo)) {
      const list = (state.data.sbStarts as number[] | undefined) ?? [];
      list.push(time);
      state.data.sbStarts = list;
    }
  },
  onHit: ({ time, refinement, hit, state }) => {
    // 落下攻撃発動時15s「落霞の初彩」(落下限定CD+28〜56%)
    // 複合コンボ(ヴァレサ plunge_combo 等)内のスキルヒットでも「暮光の輝彩」を更新
    const sbStarts = (state.data.sbStarts as number[] | undefined) ?? [];
    let sbCursor = (state.data.sbCursor as number | undefined) ?? 0;
    let sbUntil = (state.data.sbUntil as number | undefined) ?? -99;
    let consumeAt = (state.data.consumeAt as number | undefined) ?? Infinity;

    if (time >= consumeAt) {
      sbUntil = -99;
      consumeAt = Infinity;
    }

    while (sbCursor < sbStarts.length && sbStarts[sbCursor] <= time + 0.001) {
      sbUntil = sbStarts[sbCursor] + 15;
      consumeAt = Infinity;
      sbCursor++;
    }

    if (hit.category === "skill" || hit.category === "burst") {
      sbUntil = time + 15;
      consumeAt = Infinity;
    }

    state.data.sbCursor = sbCursor;
    state.data.sbUntil = sbUntil;

    if (hit.category === "plunge") {
      // 落下攻撃使用時に「落霞の初彩」(+28〜56%)が自動付与、さらに「暮光の輝彩」有効中なら(+40〜80%)加算
      // 着地命中0.1s後に消費
      let cd = rScale(refinement, 28, 56);
      if (time <= sbUntil + 0.001) {
        cd += rScale(refinement, 40, 80);
      }
      state.data.consumeAt = time + 0.1;
      return {
        bonusStats: {
          categoryCd: { plunge: cd },
        },
      };
    }

    state.data.consumeAt = consumeAt;
  },
  description: "★5 基礎攻撃力674 / サブ:cd 44.1 / 常時攻撃+28〜56%、落下時落下CD+28〜56%、スキル・爆発後落下CDさらに+40〜80%(着地0.1s後消費)",
};
