import type { WeaponDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS, isBurstAction, isSkillAction, rScale } from "../utils";

export const angelosheptades: WeaponDef = {
  id: "angelosheptades",
  name: "塵と光の七つの誓約",
  enName: "Angelos' Heptades",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/angelosheptades.webp",
  baseAtk: 741,
  subStat: { type: "atkPct", value: 16.54 },
  passiveStats: (r) => ({
    // 終末の後裔の冠: 常時攻撃力+12/15/18/21/24%
    atkPct: rScale(r, 12, 24),
  }),
  onAction: ({ time, refinement, combo, hasSelfShield, hasHexerei, addBuff }) => {
    // 装備者がシールドを生成した時(20s): 装備者の攻撃力1000毎にフィールド上キャラの全与ダメ+10/13/16/19/22% (上限26/34/42/50/58%)
    // 魔導秘儀発動時: 待機中の魔導キャラにも上記効果の50%を付与
    // ※14s毎のエネルギー14〜18回復は Pass 2 事前集計で反映
    if (!hasSelfShield) return;
    if (!isSkillAction(combo) && !isBurstAction(combo)) return;

    const per1000 = rScale(refinement, 10, 22);
    const cap = rScale(refinement, 26, 58);

    // フィールド上キャラに100%
    addBuff({
      id: "angelos-active",
      label: "塵と光の七つの誓約 (出場キャラ攻撃力参照ダメバフ)",
      target: "active",
      start: time,
      duration: 20,
      dynamic: ({ sourceStats }) => ({
        dmgBonus: { all: Math.min(cap, (sourceStats.atk / 1000) * per1000) },
      }),
    });

    // 魔導秘儀時: 待機中の魔導キャラに50% (出場キャラには angelos-active が乗るため、待機中魔導キャラのみ差分適用は
    // target:"party" で出場中以外の魔導キャラを判定できないため、魔導キャラ向け半減バフを50%+出場時追加50%に分割！)
    if (hasHexerei) {
      addBuff({
        id: "angelos-active",
        label: "塵と光の七つの誓約 (出場キャラ追加50%)",
        target: "active",
        start: time,
        duration: 20,
        dynamic: ({ sourceStats, targetSlot }) => {
          const full = Math.min(cap, (sourceStats.atk / 1000) * per1000);
          return {
            dmgBonus: { all: HEXEREI_CHAR_IDS.has(targetSlot.charId) ? full * 0.5 : full },
          };
        },
      });
      addBuff({
        id: "angelos-hex-party",
        label: "塵と光の七つの誓約・魔導秘儀 (魔導キャラ常時50%)",
        target: "party",
        start: time,
        duration: 20,
        dynamic: ({ sourceStats, targetSlot }) => {
          if (!HEXEREI_CHAR_IDS.has(targetSlot.charId)) return {};
          const full = Math.min(cap, (sourceStats.atk / 1000) * per1000);
          return { dmgBonus: { all: full * 0.5 } };
        },
      });
    }
  },
  description: "★5 基礎攻撃力741 / サブ:atkPct 16.54 / 攻撃+12〜24%、シールド生成で20s攻撃力1000毎出場キャラ全ダメ+10〜22%(上限26〜58%,魔導秘儀時は待機魔導キャラにも50%)＆14s毎エネ+14〜18",
};
