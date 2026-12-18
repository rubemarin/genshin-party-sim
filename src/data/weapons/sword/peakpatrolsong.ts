import type { WeaponDef } from "../../../types/sim";
import { addIndependentStack, rScale } from "../utils";

export const peakpatrolsong: WeaponDef = {
  id: "peakpatrolsong",
  name: "岩峰を巡る歌",
  enName: "Peak Patrol Song",
  category: "sword",
  rarity: 5,
  icon: "assets/weapons/peakpatrolsong.png",
  baseAtk: 542,
  subStat: { type: "defPct", value: 82.69 },
  onHit: ({ time, refinement, hit, stats, state, addDynamicBuff }) => {
    // 枯れぬ盛年:
    // ・通常攻撃または落下攻撃が命中すると「栄華の歌」獲得(0.1s CD, 6s, 最大2層):
    //   1層ごとに防御力+8〜16%、全元素ダメージ+10〜20%
    // ・2層に到達または2層の継続時間更新時、装備者防御力1000毎にチーム全員の全元素ダメ+8〜16%(上限25.6〜51.2%, 15s)
    if (hit.category === "normal" || hit.category === "plunge") {
      const nextAt = (state.data.stackCd as number | undefined) ?? -99;
      if (time >= nextAt) {
        state.data.stackCd = time + 0.1;
        const stacks = addIndependentStack(state.data, "gloryStacks", time, 6, 2);
        const defPerStack = rScale(refinement, 8, 16);
        const elemPerStack = rScale(refinement, 10, 20);
        const elemBonus = elemPerStack * stacks;
        addDynamicBuff({
          id: "peakpatrol-self",
          label: `岩峰を巡る歌・栄華の歌 (${stacks}層)`,
          target: "self",
          start: time,
          duration: 6,
          stats: {
            defPct: defPerStack * stacks,
            dmgBonus: {
              pyro: elemBonus,
              hydro: elemBonus,
              electro: elemBonus,
              cryo: elemBonus,
              dendro: elemBonus,
              anemo: elemBonus,
              geo: elemBonus,
            },
          },
        });

        if (stacks >= 2) {
          const per1000 = rScale(refinement, 8, 16);
          const cap = rScale(refinement, 25.6, 51.2);
          // 2層到達時の自己防御バフ込み防御力をスナップショット下限として保持(6s経過後も15s間維持)
          const snapDef = stats.def + (stats.baseDef * (defPerStack * 2)) / 100;
          addDynamicBuff({
            id: "peakpatrol-team",
            label: "岩峰を巡る歌 (防御参照チーム全元素ダメ)",
            target: "party",
            start: time,
            duration: 15,
            dynamic: ({ sourceStats }) => {
              const effDef = Math.max(snapDef, sourceStats.def);
              const teamBonus = Math.min(cap, (effDef / 1000) * per1000);
              return {
                dmgBonus: {
                  pyro: teamBonus,
                  hydro: teamBonus,
                  electro: teamBonus,
                  cryo: teamBonus,
                  dendro: teamBonus,
                  anemo: teamBonus,
                  geo: teamBonus,
                },
              };
            },
          });
        }
      }
    }
  },
  description: "★5 基礎攻撃力542 / サブ:defPct 82.69 / 通常・落下命中で防御+8〜16%＆全元素+10〜20%(最大2層)、2層時防御1000毎チーム全元素+8〜16%(上限25.6〜51.2%,15s)",
};
