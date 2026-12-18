import type { WeaponDef } from "../../../types/sim";
import { rScale, SELF_HP_DRAIN_CHAR_IDS } from "../utils";

export const harbingerofdawn: WeaponDef = {
  id: "harbingerofdawn",
  name: "黎明の神剣",
  enName: "Harbinger of Dawn",
  category: "sword",
  rarity: 3,
  icon: "assets/weapons/harbingerofdawn.webp",
  baseAtk: 401,
  subStat: { type: "cd", value: 46.86 },
  passiveStats: (r, { charId, partyCharIds, hasHealer }) => {
    // 奮い立てる: HPが90%以上の場合、会心率+14〜28%
    // 静的評価: フリーナ自傷やヒーラーなし自傷キャラ編成では未発動扱い
    const hasFurinaDrain = partyCharIds?.includes("furina") ?? false;
    const isSelfDrain = Boolean(charId && SELF_HP_DRAIN_CHAR_IDS.has(charId));
    if (hasFurinaDrain || (isSelfDrain && !hasHealer)) {
      return {};
    }
    return {
      cr: rScale(r, 14, 28),
    };
  },
  onHit: ({ char, partyChars, hasHealer, refinement, charHpPct }) => {
    // 実戦闘中のHP%によるリアルタイム補正（被弾で90%未満になったら解除、回復で90%以上に戻ったら再発動）
    const hasFurinaDrain = partyChars.some((c) => c.id === "furina");
    const isSelfDrain = SELF_HP_DRAIN_CHAR_IDS.has(char.id);
    const staticActive = !(hasFurinaDrain || (isSelfDrain && !hasHealer));
    const runtimeActive = charHpPct >= 90 - 1e-6;
    if (staticActive === runtimeActive) return;
    const crVal = rScale(refinement, 14, 28);
    return {
      bonusStats: {
        cr: runtimeActive ? crVal : -crVal,
      },
    };
  },
  description: "★3 基礎攻撃力401 / サブ:cd 46.86 / HP90%以上で会心率+14〜28% (フリーナ自傷パーティ等では未発動)",
};
