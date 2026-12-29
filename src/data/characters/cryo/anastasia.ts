import type { CharacterDef, ComboActionDef } from "../../../types/sim";

const BASE_ANASTASIA_COMBOS: ComboActionDef[] = [
    {
        id: "e",
        shortLabel: "E",
        name: "極星の聖裁 (慈愛: 蒼星の聖冠10発 + A1勲功会心ダメ+12%/慈愛封印時+16% + 氷粒子5)",
        kind: "skill",
        duration: 0.583,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.283, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1勲功: チーム会心ダメ+12% (慈愛封印時+16% / C1+攻撃15%or熟知60 / C4×1.3) & 星基礎+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const c4 = sourceSlot.constellation >= 4 ? 1.3 : 1.0;
              const isSelf = targetSlot.charId === "anastasia";
              const tIdx = partySlots.indexOf(targetSlot);
              const targetEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              // C0: 慈愛封印時は自身分(12%)を味方3人に分配(+4% -> 計+16%)
              // C1: 分配元も維持 + 慈愛封印時は300%分配(味方3人それぞれに自身分+12%＆攻撃+15%を追加)
              if (sourceSlot.constellation >= 1) {
                const selfCd = 12 * c4;
                const selfAtk = 15 * c4;
                const baseCd = 12 * c4;
                const baseAtk = targetEl === "cryo" ? 15 * c4 : 0;
                const baseEm = targetEl && targetEl !== "cryo" ? 60 * c4 : 0;
                return {
                  cd: isSelf ? baseCd : baseCd + selfCd,
                  atkPct: isSelf ? baseAtk : baseAtk + selfAtk,
                  em: baseEm,
                  stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
                };
              }
              return {
                cd: (isSelf ? 12 : 16) * c4,
                stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
              };
            },
          },
          {
            id: "anastasia-c2-love",
            label: "アナスターシャC2(慈愛): チーム星反応会心ダメ+50% (30s)",
            target: "party",
            startOffset: 0.2,
            duration: 30,
            dynamic: ({ sourceSlot }) => ({
              stellarCdBonus: sourceSlot.constellation >= 2 ? 50 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.283, label: "極星の聖裁", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.1276, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "anastasia-crown-cryo",
            label: "蒼星の聖冠 (氷)",
            startOffset: 2.0,
            interval: 1.97,
            count: 10,
            hit: { label: "蒼星の聖冠", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "anastasia-e" },
          },
          {
            id: "anastasia-crown-ssc",
            label: "蒼星の聖冠 (星反応)",
            startOffset: 2.07,
            interval: 1.97,
            count: 10,
            hit: { label: "蒼星の聖冠 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.6048, gauge: 0, icdGroup: "none", stellarType: "conduct" },
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "新世界へ (慈愛爆発: チーム星反応ダメ+30%/20s + 聖冠追撃強化 + 待機封印→次登場で凱旋自動発動)",
        kind: "burst",
        duration: 1.817,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "anastasia-q-stellar",
            label: "アナスターシャQ(新世界へ): チーム星反応ダメ+30% (20s)",
            target: "party",
            startOffset: 0.5,
            duration: 20,
            stats: { stellarDmgBonus: 30 },
          },
        ],
        hits: [
          { offset: 1.75, label: "新世界へ 初撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.6072, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "he",
        shortLabel: "hE",
        name: "極星の聖裁・長押し (栄光の加護15s + A1勲功会心ダメ+12% + 氷粒子5)",
        kind: "skill",
        duration: 0.917,
        cooldown: 15,
        cdGroup: "skill",
        particles: [{ offset: 0.167, element: "cryo", count: 5 }],
        buffs: [
          {
            id: "anastasia-a1-cd",
            label: "アナスターシャA1勲功: チーム会心ダメ+12% & 星基礎ダメ+14%",
            target: "party",
            startOffset: 0.2,
            duration: 20,
            dynamic: ({ sourceStats, sourceSlot, targetSlot, partySlots, partyElements }) => {
              const c4 = sourceSlot.constellation >= 4 ? 1.3 : 1.0;
              const tIdx = partySlots.indexOf(targetSlot);
              const targetEl = tIdx >= 0 ? partyElements?.[tIdx] : undefined;
              return {
                cd: 12 * c4,
                atkPct: sourceSlot.constellation >= 1 && targetEl === "cryo" ? 15 * c4 : 0,
                em: sourceSlot.constellation >= 1 && targetEl && targetEl !== "cryo" ? 60 * c4 : 0,
                stellarBaseDmgBonus: Math.min(14, Math.floor((sourceStats.atk / 100) * 0.7 * 100) / 100),
              };
            },
          },
        ],
        hits: [
          { offset: 0.167, label: "極星の聖裁 (長押し)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 2.8368, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q_honor",
        shortLabel: "Q(栄光)",
        hidden: true,
        name: "明けゆく極夜 (栄光爆発 561.1% + 他3名封印で本人会心ダメ+36%/計+48%)",
        kind: "burst",
        duration: 1.8,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "anastasia-seal-cd",
            label: "アナスターシャ封印分配: 本人会心ダメ追加+36% (C1: 他3名分の氷ATK+15%/非氷EM+60合算 / C4×1.3)",
            target: "self",
            startOffset: 0.4,
            duration: 16,
            dynamic: ({ sourceSlot, partySlots, partyElements }) => {
              const c4 = sourceSlot.constellation >= 4 ? 1.3 : 1.0;
              let atkPct = 0;
              let em = 0;
              if (sourceSlot.constellation >= 1 && partySlots && partyElements) {
                for (let i = 0; i < partySlots.length; i++) {
                  if (partySlots[i].charId === "anastasia") continue;
                  if (partyElements[i] === "cryo") {
                    atkPct += 15 * c4;
                  } else {
                    em += 60 * c4;
                  }
                }
              }
              return {
                cd: 36 * c4,
                ...(atkPct > 0 ? { atkPct } : {}),
                ...(em > 0 ? { em } : {}),
              };
            },
          },
        ],
        hits: [
          { offset: 1.933, label: "明けゆく極夜 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 5.6112, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "栄光 槍通常 N(x) (1〜5段自由指定・星閃時は各段最後が星反応)",
        kind: "normal",
        duration: 0.233,
        hits: [
          { offset: 0.133, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
        ],
        normalSequence: [
          {
            stepDuration: 0.233,
            hits: [
              { offset: 0.133, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.467,
            hits: [
              { offset: 0.1, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
              { offset: 0.333, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.433,
            hits: [
              { offset: 0.233, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 0.667,
            hits: [
              { offset: 0.2, label: "栄光N4 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5295, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.133 },
              { offset: 0.5, label: "栄光N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.134, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
          {
            stepDuration: 1.2,
            hits: [
              { offset: 0.533, label: "栄光N5 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.6378, gauge: 1, icdGroup: "anastasia-na", hits: 2, hitInterval: 0.017 },
              { offset: 0.567, label: "栄光N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.3837, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
            ],
          },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "重撃・フルチャージ狙い撃ち (223.2% 氷)",
        kind: "charged",
        duration: 1.433,
        hits: [
          { offset: 1.433, label: "フルチャージ狙い撃ち", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "anastasia-ca" },
        ],
      },
    {
        id: "n3",
        shortLabel: "N3",
        name: "栄光 槍通常 N3 (1〜3段ショートカット / 1.13s)",
        kind: "normal",
        duration: 1.133,
        hits: [
          { offset: 0.133, label: "栄光N1 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.7801, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 0.333, label: "栄光N2 (氷)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.5913, gauge: 1, icdGroup: "anastasia-na" },
          { offset: 0.566, label: "栄光N2 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.8174, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
          { offset: 0.933, label: "栄光N3 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 0.9922, gauge: 0, icdGroup: "anastasia-na", stellarType: "conduct" },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "蒼星の聖勅・殲滅 (1段→2段→3段を自動で順番発動)",
        kind: "special",
        duration: 0.567,
        hits: [
          { offset: 0.083, label: "殲滅1段 (氷)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.481, gauge: 1, icdGroup: "anastasia-se1", hits: 5, hitInterval: 0.083 },
          { offset: 0.583, label: "殲滅1段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.2024, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "se1",
        shortLabel: "sE1",
        hidden: true,
        name: "蒼星の聖勅・殲滅 1段目 (氷48.1%×5 + 星電導120.2%)",
        kind: "special",
        duration: 0.567,
        hits: [
          { offset: 0.083, label: "殲滅1段 (氷)", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 0.481, gauge: 1, icdGroup: "anastasia-se1", hits: 5, hitInterval: 0.083 },
          { offset: 0.583, label: "殲滅1段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.2024, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
    {
        id: "se2",
        shortLabel: "sE2",
        hidden: true,
        name: "蒼星の聖勅・殲滅 2段目 (星電導200.4%)",
        kind: "special",
        duration: 0.75,
        hits: [
          { offset: 0.317, label: "殲滅2段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.004, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
      {
        id: "se3",
        shortLabel: "sE3",
        hidden: true,
        name: "蒼星の聖勅・殲滅 3段目 (星電導280.6% / 加護停止解除)",
        kind: "special",
        duration: 1.667,
        hits: [
          { offset: 1.233, label: "殲滅3段 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.8056, gauge: 0, icdGroup: "none", stellarType: "conduct" },
        ],
      },
];

const ANASTASIA_C6_DOOM_COMBO: ComboActionDef = {
  id: "se_c6",
  shortLabel: "sE(C6)",
  name: "蒼星の聖勅・殲滅3段 (C6栄光: 250%倍率701.4% + 全員4名分A1/C1/C4バフ合算 / CT15s)",
  kind: "special",
  duration: 1.667,
  cooldown: 15,
  cdGroup: "anastasia-c6",
  hits: [
    {
      offset: 1.233,
      label: "殲滅3段 (C6/星電導)",
      category: "stellarConduct",
      element: "cryo",
      scaleStat: "atk",
      multiplier: 7.014,
      gauge: 0,
      icdGroup: "none",
      stellarType: "conduct",
    },
  ],
};

function buildAnastasiaCombos(cons: number): ComboActionDef[] {
  return cons >= 6 ? [...BASE_ANASTASIA_COMBOS, ANASTASIA_C6_DOOM_COMBO] : BASE_ANASTASIA_COMBOS;
}

export const anastasia: CharacterDef = {
  id: "anastasia",
  name: "アナスターシャ",
  enName: "anastasia",
  element: "cryo",
  weaponType: "bow",
  rarity: 5,
  icon: "assets/characters/anastasia.webp",
  energyCost: 50,
  base: {
    hp: 12735.75,
    atk: 356.38,
    def: 778.55,
    em: 0,
  },
  ascension: {
    cd: 38.4,
  },
  enablesStellarConduct: true,
  enablesStellarSwirl: true,
  defaultWeaponId: "silverdawn",
  defaultArtifactId: "heartofthefurnace",
  defaultMains: {
    sands: "atkPct",
    goblet: "atkPct",
    circlet: "cd",
  },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  passive: () => ({
    // 星基礎ダメ+14%とA1偉勲(会心ダメ+12%/封印分配)は E/hE/Q(栄光) のバフ側で適用
  }),
  combos: buildAnastasiaCombos(0),
  getCombos: buildAnastasiaCombos,
};
