import type { ArtifactSetDef } from "../../types/sim";
import { isKeidouCharId } from "../weapons/utils";

/**
 * 遥天奉翠華引 (v7.3.51 解禁聖遺物 / gi.nanoka.cc ID:15050)
 * - 2セット: 元素チャージ効率+20%
 * - 4セット: 装備者の元素スキル・元素爆発ダメージ+25%。
 *   装備者の元素スキルまたは元素爆発が敵に命中すると、チーム内の「啓導」キャラの全元素ダメージ+30% (10s, 待機中発動可, 重複不可)。
 */
export const yaoten_hosei: ArtifactSetDef = {
  id: "yaoten_hosei",
  name: "遥天奉翠華引",
  enName: "Yaoten Hosei (v7.3.51)",
  icon: "assets/artifacts/emblemofseveredfate.webp",
  twoPiece: {
    er: 20,
  },
  fourPiece: {
    dmgBonus: {
      skill: 25,
      burst: 25,
    },
  },
  onHit: (ctx) => {
    if (ctx.hit.category !== "skill" && ctx.hit.category !== "burst") return;
    ctx.addDynamicBuff({
      id: "yaoten_hosei",
      label: "遥天奉翠華引4 (チーム啓導キャラ全元素ダメ+30%)",
      target: "party",
      start: ctx.time,
      duration: 10,
      dynamic: ({ targetSlot }) =>
        isKeidouCharId(targetSlot.charId)
          ? {
              dmgBonus: {
                pyro: 30,
                hydro: 30,
                electro: 30,
                cryo: 30,
                anemo: 30,
                geo: 30,
                dendro: 30,
              },
            }
          : {},
    });
  },
  description:
    "2セット: 元素チャージ効率+20% / 4セット: スキル・爆発ダメ+25%、スキル/爆発命中時10秒間チーム内「啓導」キャラの全元素ダメ+30%（待機中発動可・重複不可）。",
};
