import type { WeaponDef } from "../../../types/sim";
import { getHealActionSpanSec, rScale } from "../utils";

export const hymnofthemaelstrom: WeaponDef = {
  id: "hymnofthemaelstrom",
  name: "旋流の讃美歌",
  enName: "Hymn of the Maelstrom",
  category: "catalyst",
  rarity: 5,
  icon: "assets/weapons/hymnofthemaelstrom.png",
  baseAtk: 542,
  subStat: { type: "hpPct", value: 66.15 },
  onAction: ({ time, refinement, char, combo, addBuff }) => {
    // 眠りのロンド (Rondo of Slumber):
    // ・与える治療効果+4〜8%
    // ・装備者が治療を行う時(10s, 最大3層, 待機可): 1層につきHP+4〜8%(3層+12〜24%)＆
    //   HP上限40,000超過分1,000毎に出場キャラの攻撃力+0.4〜0.8%(1層上限8〜16%、3層上限24〜48%)
    const healSpan = getHealActionSpanSec(char.id, combo);
    if (healSpan === null) return;
    const duration = Math.min(20, 10 + healSpan);
    const stacks = healSpan >= 4 ? 3 : 1; // 継続回復なら3層到達
    const hpPct = rScale(refinement, 4, 8) * stacks;
    const per1000 = rScale(refinement, 0.4, 0.8) * stacks;
    const cap = rScale(refinement, 8, 16) * stacks;

    addBuff({
      id: "hymn-self-hp",
      label: `旋流の讃美歌 (HP+${hpPct}%)`,
      target: "self",
      start: time,
      duration,
      stats: { hpPct },
    });
    addBuff({
      id: "hymn-active-atk",
      label: "旋流の讃美歌 (HP4万超過参照 出場キャラ攻撃力バフ)",
      target: "active",
      start: time,
      duration,
      dynamic: ({ sourceStats }) => {
        const overHp = Math.max(0, sourceStats.hp - 40000);
        const atkPct = Math.min(cap, (overHp / 1000) * per1000);
        return atkPct > 0 ? { atkPct } : {};
      },
    });
  },
  onPartyHit: ({ time, refinement, ownerChar, reaction, isStellarSwirl, addDynamicBuff }) => {
    // チーム内キャラが凍結または星拡散反応を起こすと5s間、上記HP上限と攻撃力バフ効果が+75%(追加×0.75)
    if (reaction !== "freeze" && !isStellarSwirl) return;
    if (ownerChar.id !== "vodyanitsa" && ownerChar.id !== "kokomi" && ownerChar.id !== "baizhu" && ownerChar.id !== "charlotte" && ownerChar.id !== "barbara" && ownerChar.id !== "xianyun") {
      return;
    }
    const extraHp = rScale(refinement, 4, 8) * 3 * 0.75;
    const extraPer1000 = rScale(refinement, 0.4, 0.8) * 3 * 0.75;
    const extraCap = rScale(refinement, 8, 16) * 3 * 0.75;
    addDynamicBuff({
      id: "hymn-enh-hp",
      label: `旋流の讃美歌・強化 (HP+${extraHp.toFixed(1)}%)`,
      target: "self",
      start: time,
      duration: 5,
      stats: { hpPct: extraHp },
    });
    addDynamicBuff({
      id: "hymn-enh-atk",
      label: "旋流の讃美歌・強化 (出場キャラ攻撃力+75%増)",
      target: "active",
      start: time,
      duration: 5,
      dynamic: ({ sourceStats }) => {
        const overHp = Math.max(0, sourceStats.hp - 40000);
        const atkPct = Math.min(extraCap, (overHp / 1000) * extraPer1000);
        return atkPct > 0 ? { atkPct } : {};
      },
    });
  },
  description: "★5 基礎攻撃力542 / サブ:hpPct 66.15 / 治療で10s最大3層:HP+4〜8%/層＆HP4万超過1000毎出場キャラ攻撃+0.4〜0.8%/層(上限8〜16%/層)、凍結・星拡散で5s間効果×1.75",
};
