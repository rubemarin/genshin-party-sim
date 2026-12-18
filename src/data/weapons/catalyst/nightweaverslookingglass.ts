import type { WeaponDef } from "../../../types/sim";
import { rScale } from "../utils";

export const nightweaverslookingglass: WeaponDef = {
  id: "nightweaverslookingglass",
  name: "夜を紡ぐ天鏡",
  enName: "Nightweaver's Looking Glass",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/nightweaverslookingglass.png",
  baseAtk: 542,
  subStat: { type: "em", value: 264.61 },
  onPartyHit: ({ time, ownerSlot, actorSlot, refinement, hit, isLunarBloom, state, addDynamicBuff }) => {
    // 千年の讃歌 (待機中発動可):
    // ①装備者の元素スキルが水または草ダメージを与えると4.5s「極北の祈り」: 装備者EM+60〜120
    // ②チーム内キャラが月開花反応を起こすと10s「新月の詩」: 装備者EM+60〜120
    // ③両方同時有効中のみ、チーム全員の開花+120〜240%・超開花/烈開花+80〜160%・月開花+40〜80%
    const emBonus = rScale(refinement, 60, 120);
    let updated = false;

    if (
      actorSlot === ownerSlot &&
      hit.category === "skill" &&
      (hit.element === "hydro" || hit.element === "dendro")
    ) {
      state.data.prayerUntil = time + 4.5;
      addDynamicBuff({
        id: "nightweaver-prayer",
        label: `夜を紡ぐ天鏡・極北の祈り (熟知+${emBonus})`,
        target: "self",
        start: time,
        duration: 4.5,
        stats: { em: emBonus },
      });
      updated = true;
    }

    if (isLunarBloom) {
      state.data.newMoonUntil = time + 10;
      addDynamicBuff({
        id: "nightweaver-newmoon",
        label: `夜を紡ぐ天鏡・新月の詩 (熟知+${emBonus})`,
        target: "self",
        start: time,
        duration: 10,
        stats: { em: emBonus },
      });
      updated = true;
    }

    if (updated) {
      const prayerUntil = (state.data.prayerUntil as number | undefined) ?? -99;
      const newMoonUntil = (state.data.newMoonUntil as number | undefined) ?? -99;
      const overlapEnd = Math.min(prayerUntil, newMoonUntil);
      if (overlapEnd > time) {
        addDynamicBuff({
          id: "nightweaver-team",
          label: "夜を紡ぐ天鏡 (チーム開花/超烈開花/月開花バフ)",
          target: "party",
          start: time,
          duration: overlapEnd - time,
          stats: {
            reactionDmgBonus: {
              bloom: rScale(refinement, 120, 240),
              hyperbloom: rScale(refinement, 80, 160),
              burgeon: rScale(refinement, 80, 160),
              lunarBloom: rScale(refinement, 40, 80),
            },
          },
        });
      }
    }
  },
  description: "★5 基礎攻撃力542 / サブ:em 264.61 / 水草スキルで4.5s熟知+60〜120、チーム月開花で10s熟知+60〜120、両方発動中チーム開花+120〜240%・超烈開花+80〜160%・月開花+40〜80%(待機可)",
};
