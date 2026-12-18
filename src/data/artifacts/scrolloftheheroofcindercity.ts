import type { ArtifactSetDef, ElementType, ReactionType } from "../../types/sim";

const REACTION_ELEMENTS: Partial<Record<ReactionType, ElementType[]>> = {
  vaporize: ["pyro", "hydro"],
  melt: ["pyro", "cryo"],
  overload: ["pyro", "electro"],
  superconduct: ["cryo", "electro"],
  electroCharged: ["electro", "hydro"],
  freeze: ["cryo", "hydro"],
  bloom: ["dendro", "hydro"],
  hyperbloom: ["dendro", "electro"],
  burgeon: ["dendro", "pyro"],
  burning: ["dendro", "pyro"],
  quicken: ["dendro", "electro"],
  aggravate: ["dendro", "electro"],
  spread: ["dendro"],
  lunarCharged: ["electro", "hydro"],
  lunarBloom: ["dendro", "hydro"],
  lunarCrystallize: ["geo", "hydro"],
  stellarConduct: ["cryo", "electro"],
};

const CRYSTALLIZE_AURA_ELS: ElementType[] = ["pyro", "hydro", "electro", "cryo"];

export const scrolloftheheroofcindercity: ArtifactSetDef = {
  id: "scrolloftheheroofcindercity",
  name: "灰燼の都に立つ英雄の絵巻",
  enName: "Scroll of the Hero of Cinder City",
  icon: "assets/artifacts/scrolloftheheroofcindercity.png",
  twoPiece: {},
  onRotationEnergy: ({ char, rotStart, rotDur, natlanCount, nightsoulInterval }) => {
    if (natlanCount <= 0) return null;
    const procs = Math.max(1, Math.floor(rotDur / nightsoulInterval));
    return {
      time: rotStart + Math.min(rotDur * 0.6, 5.0),
      amount: procs * 6,
      label: `${char.name} 絵巻2セット (+${procs * 6})`,
    };
  },
  onHit: (ctx) => {
    // 本家仕様: 装備者の元素に関連する元素反応を起こした時、関連元素のみチームに+12%(15s)、夜魂の加護中(ナタキャラ)は追加+28%(20s, 計+40%)
    let elements: ElementType[] | undefined;

    if (ctx.swirlElement) {
      elements = ["anemo", ctx.swirlElement];
      if (ctx.extraSwirlElement && ctx.extraSwirlElement !== ctx.swirlElement) {
        elements.push(ctx.extraSwirlElement);
      }
    } else if (
      ctx.reaction === "crystallize" ||
      ctx.transformative === "crystallize"
    ) {
      const auraEl = CRYSTALLIZE_AURA_ELS.find((el) => ctx.hasAura(el));
      elements = auraEl ? ["geo", auraEl] : ["geo"];
    } else if (ctx.isStellarSwirlEvent) {
      elements = ["anemo", "cryo"];
    } else if (ctx.isStellarConductEvent) {
      elements = ["cryo", "electro"];
    } else if (
      ctx.hit.lunarType === "crystallize" ||
      ctx.reaction === "lunarCrystallize"
    ) {
      elements = ["geo", "hydro"];
    } else if (ctx.isLunarChargedEvent) {
      elements = ["electro", "hydro"];
    } else if (ctx.isLunarBloomEvent) {
      elements = ["dendro", "hydro"];
    } else if (ctx.reaction && REACTION_ELEMENTS[ctx.reaction]) {
      elements = REACTION_ELEMENTS[ctx.reaction];
    } else if (ctx.transformative && REACTION_ELEMENTS[ctx.transformative]) {
      elements = REACTION_ELEMENTS[ctx.transformative];
    }

    if (!elements || elements.length === 0) return;
    // 装備者自身の元素に関連する反応のみ発動
    if (!elements.includes(ctx.char.element)) return;

    for (const el of elements) {
      ctx.addDynamicBuff({
        id: `scroll-12-${el}`,
        label: `絵巻4 (${el}ダメ+12%)`,
        target: "party",
        start: ctx.time,
        duration: 15,
        stats: { dmgBonus: { [el]: 12 } },
      });
      if (ctx.hasNightsoul) {
        ctx.addDynamicBuff({
          id: `scroll-28-${el}`,
          label: `絵巻4・夜魂 (${el}ダメ+28%)`,
          target: "party",
          start: ctx.time,
          duration: 20,
          stats: { dmgBonus: { [el]: 28 } },
        });
      }
    }
  },
  description:
    "2セット: 夜魂バースト時エネルギー+6 / 4セット: 関連元素反応後、関連元素ダメ+12%(15秒)、夜魂の加護中さらに+28%(20秒・計+40%)。",
};
