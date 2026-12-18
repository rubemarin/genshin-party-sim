import type { ArtifactSetDef } from "../../types/sim";

export const finaleofthedeepgalleries: ArtifactSetDef = {
  id: "finaleofthedeepgalleries",
  name: "深廊の終曲",
  enName: "Finale of the Deep Galleries",
  icon: "assets/artifacts/finaleofthedeepgalleries.png",
  twoPiece: {
    dmgBonus: {
      cryo: 15,
    },
  },
  onHit: (ctx) => {
    // 本家仕様: エネルギー0の時のみ通常+60%・爆発+60%。通常ダメで爆発バフ6秒停止、爆発ダメで通常バフ6秒停止
    const normalDisabledUntil =
      (ctx.state.data.normalDisabledUntil as number | undefined) ?? -99;
    const burstDisabledUntil =
      (ctx.state.data.burstDisabledUntil as number | undefined) ?? -99;

    const bonus: { normal?: number; burst?: number } = {};
    if (ctx.isEnergyZero) {
      if (ctx.hit.category === "normal" && ctx.time > normalDisabledUntil) {
        bonus.normal = 60;
      }
      if (ctx.hit.category === "burst" && ctx.time > burstDisabledUntil) {
        bonus.burst = 60;
      }
    }

    if (ctx.hit.category === "normal") {
      ctx.state.data.burstDisabledUntil = ctx.time + 6;
    } else if (ctx.hit.category === "burst") {
      ctx.state.data.normalDisabledUntil = ctx.time + 6;
    }

    if (bonus.normal != null || bonus.burst != null) {
      return { bonusStats: { dmgBonus: bonus } };
    }
  },
  description:
    "2セット: 氷ダメ+15% / 4セット: エネルギー0時、通常・爆発ダメ+60%（通常と爆発のバフは6秒間排他）。",
};
