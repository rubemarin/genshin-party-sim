import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, rScale } from "../utils";

export const keyofkhajnisut: WeaponDef = {
  id: "keyofkhajnisut",
  name: "聖顕の鍵",
  enName: "Key of Khaj-Nisut",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/keyofkhajnisut.png",
  baseAtk: 542,
  subStat: { type: "hpPct", value: 66.15 },
  passiveStats: (r) => ({
    hpPct: rScale(r, 20, 40),
  }),
  onHit: ({ time, refinement, hit, state, addDynamicBuff }) => {
    // 砂海に沈みし叙事詩:
    // ・元素スキル命中時(0.3s CD)、「壮大な詩篇」(20s, 最大3層): 1層毎に装備者HP上限の0.12〜0.24%を自身熟知へ加算
    // ・3層到達または更新時、装備者HP上限の0.20〜0.40%を周囲チーム全員の熟知へ加算(20s)
    if (hit.category !== "skill") return;
    const nextAt = (state.data.stackCd as number | undefined) ?? -99;
    if (time < nextAt) return;
    state.data.stackCd = time + 0.3;
    const stacks = addIndependentStack(state.data, "poemStacks", time, 20, 3);
    const selfRate = (rScale(refinement, 0.12, 0.24) / 100) * stacks;
    addDynamicBuff({
      id: "keyofkhajnisut-self",
      label: `聖顕の鍵・壮大な詩篇 (${stacks}層 自身熟知)`,
      target: "self",
      start: time,
      duration: 20,
      dynamic: ({ sourceStats }) => ({
        em: sourceStats.hp * selfRate,
      }),
    });
    if (stacks >= 3) {
      const teamRate = rScale(refinement, 0.2, 0.4) / 100;
      addDynamicBuff({
        id: "keyofkhajnisut-team",
        label: "聖顕の鍵 (HP参照チーム熟知配布)",
        target: "party",
        start: time,
        duration: 20,
        dynamic: ({ sourceStats }) => ({
          em: sourceStats.hp * teamRate,
        }),
      });
    }
  },
  description: "★5 基礎攻撃力542 / サブ:hpPct 66.15 / HP+20〜40%、スキル命中3層で自身熟知+HP×0.36〜0.72% & チーム熟知+HP×0.20〜0.40%(20s)",
};
