import type { CharacterOverride } from "./overrides";

export const DPS_CHARACTER_OVERRIDES: Record<string, CharacterOverride> = {
  // ===================== ムアラニ (水 / 法器 / サメくん3層噛みつき 毎回蒸発2.0x + Q A4 HP基礎加算) =====================
  mualani: {
    defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cd" },
    subStatPriority: ["cr", "cd", "hpPct", "em"],
    comboOverrides: {
      e_3bite: {
        id: "e_3bite",
        shortLabel: "E 3噛み",
        name: "ザブザブサメくん (3層噛みつき 78.1%HP×3 毎回蒸発2.0x + 水粒子5)",
        kind: "normal",
        duration: 7.4,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "hydro", count: 5 }],
        hits: [
          // 15.62% + 3*7.81% + 39.06% = 78.1% HP (Lv10満額) を 2.1s 間隔で 3回 (毎回蒸発!)
          { offset: 1.8, label: "サメくん3層噛みつき(1)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
          { offset: 4.1, label: "サメくん3層噛みつき(2)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
          { offset: 6.4, label: "サメくん3層噛みつき(3)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "爆裂サメミサイル (105.2% + A4 2層30% = 135.2% HP 蒸発)",
        kind: "burst",
        duration: 1.6,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.2, label: "サメミサイル (A4+30%HP)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.3519, gauge: 1, icdGroup: "none" },
        ],
      },
      e_1bite_q: {
        id: "e_1bite_q",
        shortLabel: "E 1噛み Q",
        name: "本家ムアラニ前半: E + 3層噛みつき1回 + E解除 + 爆発 (蒸発2連 + 水粒子5)",
        kind: "burst",
        duration: 5.4,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 1.5, element: "hydro", count: 5 }],
        hits: [
          { offset: 1.9, label: "サメくん3層噛みつき(1)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
          { offset: 4.5, label: "サメミサイル (A4+30%HP)", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 1.3519, gauge: 1, icdGroup: "none" },
        ],
      },
      e_1bite: {
        id: "e_1bite",
        shortLabel: "E 1噛み",
        name: "本家ムアラニ後半: E + 3層噛みつき1回 + E解除 (蒸発1発 + 水粒子5)",
        kind: "normal",
        duration: 3.6,
        cooldown: 6,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "hydro", count: 5 }],
        hits: [
          { offset: 2.0, label: "サメくん3層噛みつき(2)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.7812, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== キィニチ (草 / 両手剣 / 廻狩貫鱗砲1237%×4 + A4+320%×2) =====================
  kinich: {
    comboOverrides: {
      e_4cannon: {
        id: "e_4cannon",
        shortLabel: "E 4砲",
        name: "懸狩り・宙の遊猟 (ループショット×12 + 廻狩貫鱗砲1237%×4 + 草粒子5)",
        kind: "skill",
        duration: 9.8,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 1.8, element: "dendro", count: 5 }],
        hits: [
          // 砲撃1 (A4+320%ATK加算 = 1557%)
          { offset: 0.6, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 2.1, label: "廻狩貫鱗砲(1) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          // 砲撃2 (A4+320%ATK加算)
          { offset: 3.0, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 4.5, label: "廻狩貫鱗砲(2) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          // 砲撃3
          { offset: 5.4, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 6.9, label: "廻狩貫鱗砲(3)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
          // 砲撃4
          { offset: 7.8, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 3, hitInterval: 0.45 },
          { offset: 9.3, label: "廻狩貫鱗砲(4)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        ],
      },
      e_5cannon: {
        id: "e_5cannon",
        shortLabel: "E 5砲",
        name: "懸狩り・宙の遊猟 (ループショット×10 + 廻狩貫鱗砲1237%×5 + A4強化×2 + 草粒子5)",
        kind: "skill",
        duration: 10.6,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 1.8, element: "dendro", count: 5 }],
        hits: [
          // 本家 KQMsim Config: for c < 5 { attack:2; skill[hold=1]; } (5砲 + 燃焼でA4+320%ATK加算×2発)
          { offset: 0.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 1.7, label: "廻狩貫鱗砲(1) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          { offset: 2.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 3.7, label: "廻狩貫鱗砲(2) A4強化", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 15.5739, gauge: 1, icdGroup: "none" },
          { offset: 4.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 5.7, label: "廻狩貫鱗砲(3)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
          { offset: 6.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 7.7, label: "廻狩貫鱗砲(4)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
          { offset: 8.5, label: "ループショット", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 1.031, gauge: 1, icdGroup: "kinich-loop", hits: 2, hitInterval: 0.42 },
          { offset: 9.7, label: "廻狩貫鱗砲(5)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 12.3739, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "偉大なる聖龍を崇拝せよ (241% + 龍息217%×5)",
        kind: "burst",
        duration: 1.65,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.0, label: "アハウ召喚", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.412, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "kinich-dragon-breath",
            label: "アハウ龍息",
            startOffset: 3.0,
            interval: 2.4,
            count: 5,
            hit: { label: "龍息", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 2.1733, gauge: 1, icdGroup: "kinich-q" },
          },
        ],
      },
    },
  },

  // ===================== チャスカ (風 / 弓 / シャイニング弾×16 炎氷変換溶解連発 + 風粒子5) =====================
  chasca: {
    passive: () => ({
      dmgBonus: { charged: 65 }, // A1: 異元素3種でシャイニング弾ダメ+65%
    }),
    comboOverrides: {
      e_4ca: {
        id: "e_4ca",
        shortLabel: "E 4CA",
        name: "スピリットリボルバー (シャイニング弾300%×16 + 追撃 + 風粒子5)",
        kind: "charged",
        duration: 9.0,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "anemo", count: 5 }],
        hits: [
          // 4回のフルチャージ装填 (本家ICD準拠: シャイニング弾は2ヒット毎の付着のため各CAで炎・氷約半数が溶解)
          // CA 1
          { offset: 1.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 1.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 2.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 2.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 2.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
          // CA 2
          { offset: 3.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 3.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 4.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 4.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 4.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
          // CA 3
          { offset: 5.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 5.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 6.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 6.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 6.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
          // CA 4
          { offset: 7.7, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 7.85, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 8.0, label: "シャイニング氷弾", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-c" },
          { offset: 8.15, label: "シャイニング炎弾", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9983, gauge: 1, icdGroup: "chasca-p" },
          { offset: 8.25, label: "シャドウハント風弾", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.7568, gauge: 1, icdGroup: "chasca-anemo" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "ソウルリーパーの猛襲 (変換弾×4 + 風弾×2)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "ゲイルスプリット", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.584, gauge: 1, icdGroup: "none" },
          { offset: 1.3, label: "ラディアント弾(炎)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 3.7224, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 0.1 },
          { offset: 1.45, label: "ラディアント弾(氷)", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.7224, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 0.1 },
        ],
      },
    },
  },

  // ===================== ヴァレサ (雷 / 法器 / A1落下+180%ATK加算 + A4攻撃+70% + 猛烈落下＆特殊爆発連打) =====================
  varesa: {
    passive: ({ stats }) => ({
      atkPct: 70, // A4: 夜魂バースト2層で攻撃+70%
      flatDmg: { plunge: stats.atk * 1.4 }, // A1: 猛烈落下実数加算 (50%〜180% ATK平均)
    }),
    comboOverrides: {
      plunge_combo: {
        id: "plunge_combo",
        shortLabel: "落下ループ",
        name: "ECP×4 + 特殊爆発カブラム×2 (A1加算180%ATK + 雷粒子6)",
        kind: "special",
        duration: 8.8,
        particles: [
          { offset: 0.6, element: "electro", count: 3 },
          { offset: 4.5, element: "electro", count: 3 },
        ],
        hits: [
          // セット1: E→CA→落下→猛烈落下→特殊Q (エネルギー30相当)
          { offset: 0.4, label: "突進E", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.9152, gauge: 1, icdGroup: "none" },
          { offset: 1.2, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5, gauge: 1, icdGroup: "none" },
          { offset: 2.3, label: "猛烈落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 8.2, gauge: 1, icdGroup: "none" },
          { offset: 3.1, label: "特殊爆発カブラム", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
          // セット2
          { offset: 4.4, label: "突進E", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.9152, gauge: 1, icdGroup: "none" },
          { offset: 5.2, label: "落下攻撃", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 5.5, gauge: 1, icdGroup: "none" },
          { offset: 6.3, label: "猛烈落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 8.2, gauge: 1, icdGroup: "none" },
          { offset: 7.1, label: "特殊爆発カブラム", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 7.2475, gauge: 1, icdGroup: "none" },
          // 締め落下
          { offset: 8.3, label: "猛烈落下", category: "plunge", element: "electro", scaleStat: "atk", multiplier: 8.2, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== ファルカ (風 / 両手剣 / A1独立乗算2.2x + 風炎二刀流連撃 + A1/A4ダメバフ+55%) =====================
  varka: {
    passive: ({ stats, partyElements }) => {
      const anemoOrPhec = (partyElements ?? []).filter((e) => ["anemo", "pyro", "hydro", "electro", "cryo"].includes(e)).length;
      const mult = anemoOrPhec >= 4 ? 2.2 : anemoOrPhec >= 2 ? 1.4 : 1.0;
      const a1Dmg = Math.min(25, (stats.atk / 1000) * 10);
      return {
        independentMult: { skill: mult, normal: mult, charged: mult },
        dmgBonus: { all: a1Dmg + 30 }, // A1最大25% + A4 4層30%
      };
    },
    comboOverrides: {
      e_combo: {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "四風の剣技 (風炎二刀流 N1Cw×4 + 特殊スキル×2 + 通常連撃, A1 2.2x + 風粒子5)",
        kind: "skill",
        duration: 8.5,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.5, element: "anemo", count: 5 }],
        hits: [
          // スキル初撃501.1%は独立乗算2.2x対象外のため 5.0112/2.2=2.2778 として実質501.1%を再現
          { offset: 0.4, label: "スキル初撃", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.2778, gauge: 1, icdGroup: "none" },
          // N4sE + N1sE の特殊スキル部分（風170.4%×2 + 炎316.4%×2）
          { offset: 1.5, label: "四風昇華斬(風)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.704, gauge: 1, icdGroup: "varka-e-a", hits: 2, hitInterval: 3.6 },
          { offset: 1.65, label: "四風昇華斬(炎)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.164, gauge: 1, icdGroup: "varka-e-p", hits: 2, hitInterval: 3.6 },
          // 強化重撃 Cw（風113.9% + 炎211.6%）×5回
          { offset: 2.0, label: "四風重撃(風)", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.139, gauge: 1, icdGroup: "varka-ca-a", hits: 5, hitInterval: 1.35 },
          { offset: 2.15, label: "四風重撃(炎)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.116, gauge: 1, icdGroup: "varka-ca-p", hits: 5, hitInterval: 1.35 },
          // 強化通常連撃（N1×7 + N2-N4 風498.2% / 炎276.4%）
          { offset: 1.0, label: "強化通常(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.835, gauge: 1, icdGroup: "varka-na-a", hits: 8, hitInterval: 0.9 },
          { offset: 1.15, label: "強化通常(炎)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.921, gauge: 1, icdGroup: "varka-na-p", hits: 3, hitInterval: 1.2 },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (2連強斬 風+炎)",
        kind: "burst",
        duration: 1.6,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "爆発1段(炎)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 5.8, gauge: 1, icdGroup: "none" },
          { offset: 1.35, label: "爆発2段(風)", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 6.4, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== プルーネ (風 / 法器 / A4チーム全ダメ最大+50% + 魔導攻撃バフ自+60%/味方+30% + 風粒子5) =====================
  prune: {
    defaultMains: { sands: "er", goblet: "atkPct", circlet: "atkPct" },
    subStatPriority: ["atkPct", "er", "cr", "cd"],
    passive: ({ partySlots }) => {
      const hexIds = new Set(["durin", "nicole", "lohen", "varka", "prune", "albedo", "klee", "mona", "fischl", "sucrose", "venti", "razor"]);
      const hexCount = partySlots.filter((s) => hexIds.has(s.charId)).length;
      return hexCount >= 2 ? { atkPct: 60 } : {};
    },
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "元素スキル (A4チーム全ダメ最大+50% & 魔導攻撃+30% + 風粒子5)",
        kind: "skill",
        duration: 0.65,
        cooldown: 12,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "anemo", count: 5 }],
        buffs: [
          {
            id: "prune-a4-dmg",
            label: "プルーネA4+魔導: チーム全ダメ最大+50% & 攻撃+30%",
            target: "party",
            startOffset: 0.2,
            duration: 18,
            dynamic: ({ sourceStats, partySlots }) => {
              const hexIds = new Set(["durin", "nicole", "lohen", "varka", "prune", "albedo", "klee", "mona", "fischl", "sucrose", "venti", "razor"]);
              const hexCount = partySlots.filter((s) => hexIds.has(s.charId)).length;
              return {
                dmgBonus: { all: Math.min(50, Math.max(0, sourceStats.atk - 2000) * 0.025) },
                atkPct: hexCount >= 2 ? 30 : 0,
              };
            },
          },
        ],
        hits: [
          { offset: 0.35, label: "プルーネ E", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 3.0139, gauge: 1, icdGroup: "none" },
          { offset: 0.55, label: "プルーネ変換撃", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.6821, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "元素爆発 (継続追撃×10)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "プルーネ Q初撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.7453, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "prune-q-dot",
            label: "プルーネ爆発追撃",
            startOffset: 2.0,
            interval: 1.35,
            count: 9,
            hit: { label: "爆発追撃", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 1.2679, gauge: 1, icdGroup: "prune-q" },
          },
        ],
      },
    },
  },

  // ===================== ローエン (氷 / 長柄 / 魔導ダメ+40% + N1C2連撃 + 特殊スキル×2 + 戦意爆発6段) =====================
  lohen: {
    passive: () => ({
      atkPct: 15,
      dmgBonus: { normal: 40, charged: 40 }, // 魔導バフ
    }),
    comboOverrides: {
      e_combo: {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "氷刃連撃 (N1C2×9 + 特殊スキル×2 + 氷粒子5)",
        kind: "normal",
        duration: 8.6,
        cooldown: 15,
        cdGroup: "skill",
        particles: [
          { offset: 1.0, element: "cryo", count: 2 },
          { offset: 4.0, element: "cryo", count: 2 },
          { offset: 7.0, element: "cryo", count: 1 },
        ],
        hits: [
          // N1 (171.4%) × 9 + 重撃2連 (209.1% × 2) × 9
          { offset: 0.4, label: "氷刃 N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "lohen-na", hits: 9, hitInterval: 0.85 },
          { offset: 0.65, label: "氷刃重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.091, gauge: 1, icdGroup: "lohen-ca", hits: 9, hitInterval: 0.85 },
          { offset: 0.85, label: "氷刃重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.091, gauge: 1, icdGroup: "lohen-ca", hits: 9, hitInterval: 0.85 },
          // 特殊スキル (114%×4 × 1.4倍 = 638.4%) × 2回
          { offset: 1.2, label: "特殊スキル貫通撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.596, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
          { offset: 5.2, label: "特殊スキル貫通撃", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.596, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "戦意爆発 (213.8%×1.4 × 6段 = 1796%)",
        kind: "burst",
        duration: 1.55,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.75, label: "戦意爆発斬", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.9932, gauge: 1, icdGroup: "lohen-q", hits: 6, hitInterval: 0.12 },
        ],
      },
    },
  },

  // ===================== 胡桃 (炎 / 長柄 / HP6.26%→攻撃変換 + A4炎+33% + 9N1CD毎回蒸発) =====================
  hutao: {
    defaultMains: { sands: "hpPct", goblet: "pyroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "em", "hpPct"],
    passive: ({ stats }) => ({
      atkFlat: Math.min(stats.baseAtk * 4, stats.hp * 0.0626), // スキルHP→ATK変換
      dmgBonus: { pyro: 33 }, // A4: HP50%以下で炎ダメ+33%
    }),
    comboOverrides: {
      e_9n1cd: {
        id: "e_9n1cd",
        shortLabel: "E 9N1CD",
        name: "蝶導来世 (9×N1+重撃 毎回蒸発 + 血梅香 + 炎粒子3)",
        kind: "charged",
        duration: 9.0,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "pyro", count: 3 }],
        hits: [
          // 9×N1 (83.6%) + 9×重撃 (242.6%, ICDなし毎回蒸発!)
          { offset: 0.45, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.836, gauge: 1, icdGroup: "hutao-na", hits: 9, hitInterval: 0.92 },
          { offset: 0.72, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.426, gauge: 1, icdGroup: "none", hits: 9, hitInterval: 0.92 },
          { offset: 4.2, label: "血梅香", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 4.0 },
        ],
      },
      e_8n2c_2n1c: {
        id: "e_8n2c_2n1c",
        shortLabel: "E 8N2C 2N1C",
        name: "蝶導来世 (8×N2CD + 2×N1C: 重撃10連毎回蒸発 + 血梅香 + 炎粒子3)",
        kind: "charged",
        duration: 9.2,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.5, element: "pyro", count: 3 }],
        hits: [
          // 本家 KQMsim Config: 8×(N2CD) + 2×(N1C) = N1×10, N2×8, 重撃×10(ICDなし毎回蒸発!) + 血梅香×2
          { offset: 0.35, label: "胡桃 N1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8365, gauge: 1, icdGroup: "hutao-na", hits: 10, hitInterval: 0.88 },
          { offset: 0.55, label: "胡桃 N2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.8609, gauge: 1, icdGroup: "hutao-na", hits: 8, hitInterval: 0.88 },
          { offset: 0.78, label: "胡桃 重撃 (蒸発)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.4257, gauge: 1, icdGroup: "none", hits: 10, hitInterval: 0.88 },
          { offset: 4.2, label: "血梅香", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.152, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 4.0 },
        ],
      },
    },
  },

  // ===================== 夜蘭 (水 / 弓 / Qサイコロ3連×15発 + A4出場ダメ平均+28%) =====================
  yelan: {
    defaultMains: { sands: "hpPct", goblet: "hydroDmg", circlet: "cr" },
    subStatPriority: ["cr", "cd", "hpPct", "er"],
    passive: ({ partyElements }) => {
      const distinct = new Set(partyElements ?? []).size;
      const hpPct = [0, 6, 12, 18, 30][Math.min(4, distinct)] ?? 18;
      return { hpPct };
    },
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "絡み合う命の糸 (40.7%HP + 水粒子4)",
        kind: "skill",
        duration: 0.65,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.45, element: "hydro", count: 4 }],
        hits: [
          { offset: 0.4, label: "命の糸", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.407, gauge: 1, icdGroup: "none" },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "深謀玲瓏賽 (サイコロ8.77%HP×3×14発 + A4出場ダメ+28%)",
        kind: "burst",
        duration: 1.55,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "yelan-a4",
            label: "夜蘭A4: 出場キャラ全ダメ+28% (平均)",
            target: "active",
            startOffset: 0.8,
            duration: 15,
            stats: { dmgBonus: { all: 28 } },
          },
        ],
        hits: [
          { offset: 1.0, label: "爆発初撃", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1315, gauge: 2, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "yelan-dice-1",
            label: "玲瓏一擲(1)",
            startOffset: 2.0,
            interval: 1.0,
            count: 14,
            hit: { label: "玲瓏一擲", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.0877, gauge: 1, icdGroup: "none" },
          },
          {
            id: "yelan-dice-23",
            label: "玲瓏一擲(2-3)",
            startOffset: 2.08,
            interval: 1.0,
            count: 14,
            hit: { label: "玲瓏一擲×2", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1754, gauge: 0, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== 宵宮 (炎 / 弓 / E独立乗算1.617x + A1炎ダメ+20% + 3N5) =====================
  yoimiya: {
    passive: () => ({
      independentMult: { normal: 1.617 }, // 焔硝の庭火 Lv10: 通常倍率161.7%
      dmgBonus: { pyro: 16 }, // A1平均
    }),
    comboOverrides: {
      e_3n5: {
        id: "e_3n5",
        shortLabel: "N1 E 3N5D N1",
        name: "焔硝の庭火 N1+E+3×(N5D)+N1 (独立乗算1.62x + 7ヒット/セットICD準拠 + 炎粒子4)",
        kind: "normal",
        duration: 11.4,
        cooldown: 18,
        cdGroup: "skill",
        particles: [
          { offset: 1.4, element: "pyro", count: 1 },
          { offset: 3.6, element: "pyro", count: 1 },
          { offset: 5.8, element: "pyro", count: 1 },
          { offset: 8.0, element: "pyro", count: 1 },
        ],
        hits: [
          // 1セット N1×2(63.6%×2), N2(122%), N3(158.6%), N4×2(82.8%×2), N5(188.9%) → 3ヒットICDで N1-1 / N3 / N5 が蒸発・過負荷
          ...[0.9, 4.15, 7.4].flatMap((t0) => [
            { offset: t0 + 0.00, label: "N1-1 (蒸発)", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 0.14, label: "N1-2", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 0.55, label: "N2", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.22, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 1.05, label: "N3 (蒸発)", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.586, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 1.65, label: "N4-1", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.828, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 1.82, label: "N4-2", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 0.828, gauge: 1, icdGroup: "yoi-na" },
            { offset: t0 + 2.45, label: "N5 (蒸発)", category: "normal" as const, element: "pyro" as const, scaleStat: "atk" as const, multiplier: 1.889, gauge: 1, icdGroup: "yoi-na" },
          ]),
          // 末尾 N1 (attack:1)
          { offset: 10.65, label: "N1-1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
          { offset: 10.79, label: "N1-2", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 0.636, gauge: 1, icdGroup: "yoi-na" },
        ],
      },
    },
  },

  // ===================== リネ (炎 / 弓 / A4炎統一ダメ+100% + 5CA+Q+5層E) =====================
  lyney: {
    passive: ({ partyElements }) => {
      const otherPyro = Math.min(2, Math.max(0, (partyElements ?? []).filter((e) => e === "pyro").length - 1));
      return { dmgBonus: { all: 60 + otherPyro * 20 } }; // A4: 炎付着敵ダメ最大+100%
    },
    comboOverrides: {
      "4ca_q_e": {
        id: "4ca_q_e",
        shortLabel: "4CA Q E",
        name: "プロップ重撃×4 + 爆発 + 5層スキル (炎粒子5)",
        kind: "charged",
        duration: 9.4,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 8.8, element: "pyro", count: 5 }],
        hits: [
          { offset: 1.5, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.11, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 1.65 },
          { offset: 2.1, label: "プロップ花火 (A1)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.92, gauge: 1, icdGroup: "lyney-hat", hits: 4, hitInterval: 1.65 },
          { offset: 7.7, label: "大魔術・ミラクルパレード", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 10.22, gauge: 1, icdGroup: "none" },
          { offset: 8.8, label: "ビウィルダリングライト (5層)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 7.8, gauge: 1, icdGroup: "none" },
        ],
      },
      "5ca_q_e": {
        id: "5ca_q_e",
        shortLabel: "3CA Q 2CA E",
        name: "最新コンボ 3CA + Q即キャンセル + 2CA + 5層E (C1追加ハット込 + 炎粒子5)",
        kind: "charged",
        duration: 12.22,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [{ offset: 11.7, element: "pyro", count: 5 }],
        hits: [
          // 前半 3CA (aim:3 = 5.55s) + C1追加ハット1体
          { offset: 1.72, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.1104, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 1.85 },
          { offset: 2.35, label: "プロップ花火 (A1/C1)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9232, gauge: 1, icdGroup: "lyney-hat", hits: 4, hitInterval: 1.35 },
          // Q + delay(11) + 即キャンセル (5.55 - 7.70s) + Q召喚ハット花火
          { offset: 6.45, label: "大魔術・ミラクルパレード", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 2.772, gauge: 2, icdGroup: "none" },
          { offset: 7.25, label: "ミラクルパレード 花火", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 7.452, gauge: 1, icdGroup: "none" },
          { offset: 7.60, label: "プロップ花火 (Q召喚)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9232, gauge: 1, icdGroup: "lyney-hat" },
          // 後半 2CA (7.70 - 11.40s)
          { offset: 9.42, label: "プロップアロー", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 3.1104, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 1.85 },
          { offset: 10.05, label: "プロップ花火 (A1)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.9232, gauge: 1, icdGroup: "lyney-hat", hits: 2, hitInterval: 1.60 },
          // 5層E (11.40 - 12.22s)
          { offset: 11.75, label: "ビウィルダリングライト (5層)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 7.8016, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== クレー (炎 / 法器 / 強化重撃・ボンボン爆弾・爆発レーザー24発) =====================
  klee: {
    passive: () => ({ dmgBonus: { charged: 50 } }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "ボンボン爆弾×1 (跳ね3回 + ブービートラップ + 炎粒子4)",
        kind: "skill",
        duration: 1.23,
        cooldown: 10,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "pyro", count: 4 }],
        hits: [
          { offset: 0.35, label: "ボンボン爆弾", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "klee-e", hits: 3, hitInterval: 0.22 },
          { offset: 1.0, label: "ブービートラップ", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.59, gauge: 1, icdGroup: "klee-mine", hits: 4, hitInterval: 0.12 },
        ],
      },
      "2e": {
        id: "2e",
        shortLabel: "2E",
        name: "ボンボン爆弾×2 (跳ね3回×2 + ブービートラップ + 炎粒子8)",
        kind: "skill",
        duration: 1.4,
        cooldown: 20,
        cdGroup: "skill",
        particles: [
          { offset: 0.4, element: "pyro", count: 4 },
          { offset: 1.1, element: "pyro", count: 4 },
        ],
        hits: [
          { offset: 0.35, label: "ボンボン爆弾", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "klee-e", hits: 6, hitInterval: 0.18 },
          { offset: 1.1, label: "ブービートラップ", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 0.59, gauge: 1, icdGroup: "klee-mine", hits: 8, hitInterval: 0.12 },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "ドッカン花火 (レーザー76.8%×24発)",
        kind: "burst",
        duration: 1.5,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [],
        offFields: [
          {
            id: "klee-q-lasers",
            label: "ドッカン花火",
            startOffset: 1.0,
            interval: 0.42,
            count: 22,
            hit: { label: "ドッカン花火", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 0.7675, gauge: 1, icdGroup: "klee-q" },
          },
        ],
      },
      n1c_combo: {
        id: "n1c_combo",
        shortLabel: "N1C連打",
        name: "爆裂花火重撃ループ (N1+強化重撃×6)",
        kind: "charged",
        duration: 6.5,
        hits: [
          { offset: 0.35, label: "通常1", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.299, gauge: 1, icdGroup: "klee-na", hits: 6, hitInterval: 1.0 },
          { offset: 0.75, label: "爆裂花火・重撃", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.832, gauge: 1, icdGroup: "none", hits: 6, hitInterval: 1.0 },
        ],
      },
    },
  },

  // ===================== クロリンデ (雷 / 片手剣 / A1攻撃20%×3実数加算 + A4会心率+20% + 6N3E) =====================
  clorinde: {
    passive: ({ stats }) => ({
      cr: 20, // A4: 契約増減2層で会心率+20%
      flatDmg: { normal: Math.min(1800, stats.atk * 0.6), burst: Math.min(1800, stats.atk * 0.6) }, // A1: 雷反応3層で60%ATK加算(上限1800)
    }),
    comboOverrides: {
      e_6n3e: {
        id: "e_6n3e",
        shortLabel: "E 6(N3E)",
        name: "夜狩の巡回 6×(銃撃×3 + 貫通契り×3 = 36ヒット + 雷粒子5)",
        kind: "normal",
        duration: 7.5,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 1.0, element: "electro", count: 5 }],
        hits: [
          // 6×(N3: 68.7%×3 + 貫通E: 79.1%×3) — 全ヒットにA1実数加算+1800が乗る!
          { offset: 0.3, label: "馳狩銃撃", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.687, gauge: 1, icdGroup: "clorinde-na", hits: 18, hitInterval: 0.36 },
          { offset: 1.0, label: "貫通・契り×3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 0.791, gauge: 1, icdGroup: "clorinde-na", hits: 18, hitInterval: 0.36 },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "消えゆく残光 (228.8%×5ヒット)",
        kind: "burst",
        duration: 1.6,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.9, label: "消えゆく残光", category: "burst", element: "electro", scaleStat: "atk", multiplier: 2.288, gauge: 1, icdGroup: "clorinde-q", hits: 5, hitInterval: 0.1 },
        ],
      },
    },
  },

  // ===================== ナヴィア (岩 / 両手剣 / 裂晶6層E 711%×2.0×2 + A4攻撃+40%) =====================
  navia: {
    passive: () => ({
      atkPct: 40, // A4: 炎水氷雷2人で攻撃+40%
      dmgBonus: { normal: 40 }, // A1
    }),
    comboOverrides: {
      "2e_n3": {
        id: "2e_n3",
        shortLabel: "2E 2N3",
        name: "セレモニアル・クリスタルショット(6層)×2 + 岩通常2N3 (岩粒子7)",
        kind: "skill",
        duration: 6.8,
        particles: [
          { offset: 0.4, element: "geo", count: 3.5 },
          { offset: 3.8, element: "geo", count: 3.5 },
        ],
        hits: [
          // 6層E: 710.6% × 2.0(11発全弾) × 1.45(超過3層45%ダメバフ)
          { offset: 0.45, label: "クリスタルショット(6層)", category: "skill", element: "geo", scaleStat: "atk", multiplier: 14.212, customBonus: { dmgPct: 45 }, gauge: 1, icdGroup: "none" },
          { offset: 1.3, label: "岩通常連撃", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.85, gauge: 1, icdGroup: "navia-na", hits: 4, hitInterval: 0.52 },
          { offset: 3.9, label: "クリスタルショット(6層)", category: "skill", element: "geo", scaleStat: "atk", multiplier: 14.212, customBonus: { dmgPct: 45 }, gauge: 1, icdGroup: "none" },
          { offset: 4.7, label: "岩通常連撃2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.85, gauge: 1, icdGroup: "navia-na", hits: 4, hitInterval: 0.52 },
        ],
      },
      e_3n2: {
        id: "e_3n2",
        shortLabel: "E 3N2",
        name: "本家ナヴィア: クリスタルショット(6層) + 岩通常3×N2D (岩粒子3.5)",
        kind: "skill",
        duration: 4.2,
        particles: [{ offset: 0.4, element: "geo", count: 3.5 }],
        hits: [
          { offset: 0.45, label: "クリスタルショット(6層)", category: "skill", element: "geo", scaleStat: "atk", multiplier: 14.212, customBonus: { dmgPct: 45 }, gauge: 1, icdGroup: "none" },
          { offset: 1.15, label: "岩通常N1", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.85, gauge: 1, icdGroup: "navia-na", hits: 3, hitInterval: 1.0 },
          { offset: 1.55, label: "岩通常N2", category: "normal", element: "geo", scaleStat: "atk", multiplier: 1.71, gauge: 1, icdGroup: "navia-na", hits: 3, hitInterval: 1.0 },
        ],
      },
    },
  },

  // ===================== リオセスリ (氷 / 法器 / E通常独立1.703x + 強化重撃 + A4攻撃+30%) =====================
  wriothesley: {
    passive: ({ slot }) => ({
      independentMult: { normal: 1.703 },
      atkPct: 30, // A4
      dmgBonus: { charged: slot.constellation >= 1 ? 200 : 50 }, // A1 / C1 強化重撃ダメ+50% (C1で+200%)
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "アイスファング・ラッシュ (強化モード + 氷粒子5)",
        kind: "skill",
        duration: 0.4,
        cooldown: 16,
        cdGroup: "skill",
        particles: [
          { offset: 1.5, element: "cryo", count: 1 },
          { offset: 3.5, element: "cryo", count: 1 },
          { offset: 5.5, element: "cryo", count: 1 },
          { offset: 7.5, element: "cryo", count: 1 },
          { offset: 9.5, element: "cryo", count: 1 },
        ],
        hits: [],
      },
      n5c: {
        id: "n5c",
        shortLabel: "3(N5C)",
        name: "強化通常5段 + 恩典の重撃 × 3セット",
        kind: "normal",
        duration: 8.6,
        hits: [
          // 3セット: N1(0.96), N2(0.94), N3(1.22), N4(0.68×2), N5(1.63), 強化重撃(2.75)
          { offset: 0.4, label: "N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.96, gauge: 1, icdGroup: "wrio-na" },
          { offset: 0.75, label: "N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.94, gauge: 1, icdGroup: "wrio-na" },
          { offset: 1.15, label: "N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.22, gauge: 1, icdGroup: "wrio-na" },
          { offset: 1.6, label: "N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.36, gauge: 1, icdGroup: "wrio-na" },
          { offset: 2.05, label: "N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "wrio-na" },
          { offset: 2.55, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.75, gauge: 1, icdGroup: "none" },
          // Set 2
          { offset: 3.2, label: "N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.96, gauge: 1, icdGroup: "wrio-na" },
          { offset: 3.55, label: "N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.94, gauge: 1, icdGroup: "wrio-na" },
          { offset: 3.95, label: "N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.22, gauge: 1, icdGroup: "wrio-na" },
          { offset: 4.4, label: "N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.36, gauge: 1, icdGroup: "wrio-na" },
          { offset: 4.85, label: "N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "wrio-na" },
          { offset: 5.35, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.75, gauge: 1, icdGroup: "none" },
          // Set 3
          { offset: 6.0, label: "N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.96, gauge: 1, icdGroup: "wrio-na" },
          { offset: 6.35, label: "N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.94, gauge: 1, icdGroup: "wrio-na" },
          { offset: 6.75, label: "N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.22, gauge: 1, icdGroup: "wrio-na" },
          { offset: 7.2, label: "N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.36, gauge: 1, icdGroup: "wrio-na" },
          { offset: 7.65, label: "N5", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "wrio-na" },
          { offset: 8.15, label: "恩典の重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.75, gauge: 1, icdGroup: "none" },
        ],
      },
      n3c_7: {
        id: "n3c_7",
        shortLabel: "7(N3C)",
        name: "燃焼溶解 7×(N3C) (本家Config準拠: 12.6s 強化重撃7連すべて溶解)",
        kind: "normal",
        duration: 12.6,
        hits: [
          // 本家 KQMsim Config: 7 × (N1, N2, N3, 恩典の重撃) 約1.75s/セット、全重撃+一部通常が燃焼溶解(1.5x)
          { offset: 0.30, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.055, gauge: 1, icdGroup: "wrio-na", hits: 7, hitInterval: 1.75 },
          { offset: 0.62, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.024, gauge: 1, icdGroup: "wrio-na", hits: 7, hitInterval: 1.75 },
          { offset: 1.00, label: "氷N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.331, gauge: 1, icdGroup: "wrio-na", hits: 7, hitInterval: 1.75 },
          { offset: 1.48, label: "恩典の重撃 (溶解)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.753, gauge: 1, icdGroup: "none", hits: 7, hitInterval: 1.75 },
        ],
      },
      n5c_stellar: {
        id: "n5c_stellar",
        shortLabel: "4(N5C)・星電導",
        name: "星電導強化 4×(N5C) (N4・N5・強化重撃が星電導変換 + 固有星電導バフ)",
        kind: "normal",
        duration: 12.2,
        hits: [
          // 通常1〜3段 (氷): N1×5 + N2×5 + N3(2連)×4 (independentMult 1.703x はパッシブで自動適用)
          { offset: 0.35, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.055, gauge: 1, icdGroup: "wrio-na", hits: 5, hitInterval: 2.35 },
          { offset: 0.65, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.024, gauge: 1, icdGroup: "wrio-na", hits: 5, hitInterval: 2.35 },
          { offset: 1.0, label: "氷N3(2連)", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.498, gauge: 1, icdGroup: "wrio-na", hits: 4, hitInterval: 2.9 },
          // 通常4段 (星電導変換: 132.9% × 1.703 × 0.6 = 135.8% × 4回, 固有星電導+72%)
          { offset: 1.45, label: "N4 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 1.358, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 2.9, stellarType: "conduct", customBonus: { stellarDmgPct: 72 } },
          // 通常5段 (星電導変換: 179.4% × 1.703 × 0.8 = 244.4%, 1回目+72%, 2〜4回目+122%)
          { offset: 1.9, label: "N5 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.444, gauge: 0, icdGroup: "none", stellarType: "conduct", customBonus: { stellarDmgPct: 72 } },
          { offset: 4.8, label: "N5強化 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.444, gauge: 0, icdGroup: "none", hits: 3, hitInterval: 2.9, stellarType: "conduct", customBonus: { stellarDmgPct: 122 } },
          // 懲戒・躍動拳 強化重撃 (星電導変換: 275.3% × 4回, 固有星電導+122%)
          { offset: 2.45, label: "強化重撃 (星電導)", category: "stellarConduct", element: "cryo", scaleStat: "atk", multiplier: 2.753, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 2.9, stellarType: "conduct", customBonus: { stellarDmgPct: 122 } },
        ],
      },
    },
  },

  // ===================== 甘雨 (氷 / 弓 / 霜華の矢×5 毎回燃焼溶解 + A1会心率+20% + C1耐性-15%&エネ+10) =====================
  ganyu: {
    passive: ({ slot }) => ({
      cr: 20, // A1: 霜華の矢会心率+20%
      resShred: slot.constellation >= 1 ? { cryo: 15 } : {},
    }),
    constellationEnergy: (cons) => (cons >= 1 ? 10 : 0),
    comboOverrides: {
      "5ca": {
        id: "5ca",
        shortLabel: "5CA",
        name: "霜華の矢 (230%+392%) × 5発 (燃焼溶解10ヒット)",
        kind: "charged",
        duration: 9.5,
        hits: [
          // 矢(230.4%) + 霜華開花(391.7%) を 1.85s 間隔で 5発 (ICDなし毎回溶解1.5x!)
          { offset: 1.6, label: "霜華の矢・直撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none", hits: 5, hitInterval: 1.85 },
          { offset: 1.9, label: "霜華の矢・開花", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 3.917, gauge: 1, icdGroup: "none", hits: 5, hitInterval: 1.85 },
        ],
      },
      "2ca": {
        id: "2ca",
        shortLabel: "2CA",
        name: "霜華の矢 (230%+392%) × 2発 (本家R2追撃)",
        kind: "charged",
        duration: 3.85,
        hits: [
          { offset: 1.6, label: "霜華の矢・直撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.304, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 1.85 },
          { offset: 1.9, label: "霜華の矢・開花", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 3.917, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 1.85 },
        ],
      },
    },
  },

  // ===================== 神里綾華 (氷 / 片手剣 / Q霜滅 202%×19 + 終撃303% = 4141%) =====================
  ayaka: {
    passive: () => ({
      dmgBonus: { cryo: 18, normal: 30, charged: 30 },
    }),
    comboOverrides: {
      q: {
        id: "q",
        shortLabel: "Q",
        name: "神里流・霜滅 (斬撃202%×19 + 綻放303%)",
        kind: "burst",
        duration: 1.75,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.5, label: "霜滅 斬撃", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.021, gauge: 1, icdGroup: "ayaka-q", hits: 19, hitInterval: 0.25 },
          { offset: 6.3, label: "霜滅 綻放", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 3.032, gauge: 1, icdGroup: "none" },
        ],
      },
      "3n2c": {
        id: "3n2c",
        shortLabel: "3(N2C)",
        name: "本家綾華前半: 3×(N2C) (通常2段+重撃3連 × 3セット)",
        kind: "normal",
        duration: 5.4,
        hits: [
          { offset: 0.25, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na", hits: 3, hitInterval: 1.75 },
          { offset: 0.55, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na", hits: 3, hitInterval: 1.75 },
          { offset: 1.05, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca", hits: 3, hitInterval: 1.75 },
          { offset: 1.15, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca", hits: 3, hitInterval: 1.75 },
          { offset: 1.25, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca", hits: 3, hitInterval: 1.75 },
        ],
      },
      n2c: {
        id: "n2c",
        shortLabel: "N2C",
        name: "本家綾華後半: 申鶴E後の N2C (通常2段+重撃3連)",
        kind: "normal",
        duration: 1.85,
        hits: [
          { offset: 0.25, label: "氷N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.904, gauge: 1, icdGroup: "ayaka-na" },
          { offset: 0.55, label: "氷N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.962, gauge: 1, icdGroup: "ayaka-na" },
          { offset: 1.05, label: "氷重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca" },
          { offset: 1.15, label: "氷重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca" },
          { offset: 1.25, label: "氷重撃(3)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.09, gauge: 1, icdGroup: "ayaka-ca" },
        ],
      },
    },
  },

  // ===================== セノ (雷 / 長柄 / Q冥祭連撃 + 渡荒の雷×3 + A4熟知加算 + 雷粒子5) =====================
  cyno: {
    passive: ({ stats }) => ({
      em: 100, // Q中熟知+100
      flatDmg: { normal: stats.em * 1.5, skill: stats.em * 2.5 }, // A4: 通常+150%EM, 渡荒+250%EM
    }),
    comboOverrides: {
      q_combo: {
        id: "q_combo",
        shortLabel: "Q 連撃",
        name: "聖儀・煢狼の行進 (本家14.1s: 通常連撃×24 + 強化E×4 + 渡荒の雷×12 + 雷粒子6.5)",
        kind: "burst",
        duration: 13.8,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 2.5, element: "electro", count: 1.5 },
          { offset: 5.8, element: "electro", count: 1.5 },
          { offset: 9.1, element: "electro", count: 1.5 },
          { offset: 12.4, element: "electro", count: 2.0 },
        ],
        hits: [
          { offset: 1.1, label: "冥祭通常", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.48, gauge: 1, icdGroup: "cyno-na", hits: 24, hitInterval: 0.50 },
          { offset: 2.5, label: "秘儀・冥途渡し (末路)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.82, customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 3.3 },
          { offset: 2.7, label: "渡荒の雷 (A1×3)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.0, gauge: 1, icdGroup: "cyno-a1", hits: 12, hitInterval: 0.95 },
        ],
      },
      q_combo_stellar: {
        id: "q_combo_stellar",
        shortLabel: "Q 連撃・星電導",
        name: "星電導強化 聖儀・煢狼の行進 (通常42打 + 強化E×4 + 渡荒の雷星電導×12 + 熟知+200)",
        kind: "burst",
        duration: 16.2,
        cooldown: 20,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 2.5, element: "electro", count: 1.5 },
          { offset: 6.0, element: "electro", count: 1.5 },
          { offset: 9.5, element: "electro", count: 1.5 },
          { offset: 13.0, element: "electro", count: 1.5 },
        ],
        buffs: [
          {
            id: "cyno-stellar-em",
            label: "セノ星電導強化: 熟知+200 & 渡荒星電導+600%EM実数加算",
            target: "self",
            startOffset: 0.2,
            duration: 17,
            dynamic: ({ sourceStats }) => ({
              em: 200,
              flatDmg: {
                stellarConduct: (sourceStats.em + 200) * 6.0,
              },
            }),
          },
        ],
        hits: [
          // 通常連撃 (N1×9 + N2×9 + N3×8 + N4(2連)×8 = 42ヒット, A4 +150%EM加算)
          { offset: 1.0, label: "冥祭N1", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.547, gauge: 1, icdGroup: "cyno-na", hits: 9, hitInterval: 1.6 },
          { offset: 1.35, label: "冥祭N2", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.63, gauge: 1, icdGroup: "cyno-na", hits: 9, hitInterval: 1.6 },
          { offset: 1.75, label: "冥祭N3", category: "normal", element: "electro", scaleStat: "atk", multiplier: 2.068, gauge: 1, icdGroup: "cyno-na", hits: 8, hitInterval: 1.8 },
          { offset: 2.15, label: "冥祭N4(1)", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.022, gauge: 1, icdGroup: "cyno-na", hits: 8, hitInterval: 1.8 },
          { offset: 2.3, label: "冥祭N4(2)", category: "normal", element: "electro", scaleStat: "atk", multiplier: 1.022, gauge: 1, icdGroup: "cyno-na", hits: 8, hitInterval: 1.8 },
          // 強化E (末路 282.2% + ダメバフ+35%) × 4回
          { offset: 2.8, label: "秘儀・冥途渡し (末路)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.822, customBonus: { dmgPct: 35 }, gauge: 1, icdGroup: "none", hits: 4, hitInterval: 3.8 },
          // 渡荒の雷 sE (星電導変換: 200%ATK × 3本 × 4回 = 12発, 各発に +600%EM 実数加算!)
          { offset: 2.95, label: "渡荒の雷 (星電導)", category: "stellarConduct", element: "electro", scaleStat: "atk", multiplier: 2.0, gauge: 0, icdGroup: "none", hits: 12, hitInterval: 1.15, stellarType: "conduct" },
        ],
      },
    },
  },

  // ===================== 放浪者 (風 / 法器 / E浮遊 独立乗算1.537x + A1攻撃+30% + C1攻撃速度&風矢強化 + 風粒子5) =====================
  wanderer: {
    passive: () => ({
      independentMult: { normal: 1.537, charged: 1.43 },
      atkPct: 30, // A1 炎吸収 攻撃+30%
    }),
    comboOverrides: {
      e_6n3: {
        id: "e_6n3",
        shortLabel: "E 6N3",
        name: "羽画・風姿華伝 (独立乗算1.54x N2C/N3連撃 + A4風矢×16 + 風粒子5)",
        kind: "normal",
        duration: 8.6,
        cooldown: 6,
        cdGroup: "skill",
        particles: [
          { offset: 1.2, element: "anemo", count: 1 },
          { offset: 2.8, element: "anemo", count: 1 },
          { offset: 4.4, element: "anemo", count: 1 },
          { offset: 6.0, element: "anemo", count: 1 },
          { offset: 7.6, element: "anemo", count: 1 },
        ],
        hits: [
          { offset: 0.45, label: "空居N1", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.358, gauge: 1, icdGroup: "wand-na", hits: 8, hitInterval: 1.02 },
          { offset: 0.78, label: "空居N2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.285, gauge: 1, icdGroup: "wand-na", hits: 8, hitInterval: 1.02 },
          { offset: 1.15, label: "空居N3×2", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 1.88, gauge: 1, icdGroup: "wand-na", hits: 5, hitInterval: 1.55 },
          { offset: 1.4, label: "A4 風矢×4 (C1強化)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.4, gauge: 0, icdGroup: "none", hits: 4, hitInterval: 2.0 },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "狂言・式楽伍番 (265%×5 = 1325%)",
        kind: "burst",
        duration: 1.65,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.0, label: "式楽伍番", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 2.65, gauge: 1, icdGroup: "wand-q", hits: 5, hitInterval: 0.08 },
        ],
      },
    },
  },

  // ===================== エミリエ (草 / 長柄 / 燃焼ルミドゥースLv2 + A1清露600%×4 + C1スキル+20% + ダメ+36%) =====================
  emilie: {
    passive: ({ stats, slot }) => ({
      dmgBonus: {
        all: Math.min(36, (stats.atk / 1000) * 15), // A4: 燃焼敵へ最大+36%
        skill: slot.constellation >= 1 ? 20 : 0, // C1: スキル&清露ダメ+20%
      },
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "ルミドゥースの瓶 Lv2 (2連×11 + A1清露600%×4 + 草粒子5)",
        kind: "skill",
        duration: 0.6,
        cooldown: 14,
        cdGroup: "skill",
        particles: [
          { offset: 2.0, element: "dendro", count: 1 },
          { offset: 5.0, element: "dendro", count: 1 },
          { offset: 8.0, element: "dendro", count: 1 },
          { offset: 11.0, element: "dendro", count: 1 },
          { offset: 14.0, element: "dendro", count: 1 },
        ],
        hits: [
          { offset: 0.35, label: "瓶設置", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 0.85, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "emilie-lv2",
            label: "ルミドゥースLv2",
            startOffset: 1.8,
            interval: 1.5,
            count: 11,
            hit: { label: "清露の香×2", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 3.02, gauge: 1, icdGroup: "emilie-e" },
          },
          {
            id: "emilie-a1",
            label: "A1 浸漬清露 (600%)",
            startOffset: 3.8,
            interval: 3.4,
            count: 4,
            hit: { label: "浸漬清露 (A1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 6.0, gauge: 0, icdGroup: "none" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "香りの演出 (Lv3 391%×4発 + Lv2瓶自動再召喚 + A1清露×4 + 草粒子5)",
        kind: "burst",
        duration: 1.5,
        cooldown: 13.5,
        cdGroup: "burst",
        usesBurstEnergy: true,
        particles: [
          { offset: 4.5, element: "dendro", count: 1 },
          { offset: 7.5, element: "dendro", count: 1 },
          { offset: 10.5, element: "dendro", count: 1 },
          { offset: 13.5, element: "dendro", count: 1 },
          { offset: 16.5, element: "dendro", count: 1 },
        ],
        hits: [
          { offset: 1.2, label: "ルミドゥースLv3", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 3.91, gauge: 1, icdGroup: "emilie-q", hits: 4, hitInterval: 0.7 },
        ],
        offFields: [
          {
            id: "emilie-lv2",
            label: "ルミドゥースLv2 (Q引継)",
            startOffset: 4.2,
            interval: 1.5,
            count: 11,
            hit: { label: "清露の香×2", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 3.02, gauge: 1, icdGroup: "emilie-e" },
          },
          {
            id: "emilie-a1",
            label: "A1 浸漬清露 (600%)",
            startOffset: 5.2,
            interval: 3.4,
            count: 4,
            hit: { label: "浸漬清露 (A1)", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 6.0, gauge: 0, icdGroup: "none" },
          },
        ],
      },
    },
  },

  // ===================== ティナリ (草 / 弓 / 3CA 蔵蘊の矢12発 + Q12発 激化連撃) =====================
  tighnari: {
    passive: ({ stats }) => ({
      em: 50,
      dmgBonus: { charged: Math.min(60, stats.em * 0.06), burst: Math.min(60, stats.em * 0.06) },
    }),
    comboOverrides: {
      e_3ca_q: {
        id: "e_3ca_q",
        shortLabel: "E 3CA Q",
        name: "識果の種 + 花筐の矢×3 (蔵蘊×12) + 爆発12発 (草粒子4)",
        kind: "charged",
        duration: 4.8,
        cooldown: 12,
        cdGroup: "skill",
        usesBurstEnergy: true,
        particles: [{ offset: 0.4, element: "dendro", count: 4 }],
        hits: [
          { offset: 0.35, label: "スキル", category: "skill", element: "dendro", scaleStat: "atk", multiplier: 2.69, gauge: 1, icdGroup: "none" },
          // 3×花筐(157%) + 12×蔵蘊(69.5%, 各セット1〜2発草激化!)
          { offset: 0.95, label: "花筐の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 1.57, gauge: 1, icdGroup: "none", hits: 3, hitInterval: 0.9 },
          { offset: 1.15, label: "蔵蘊の矢", category: "charged", element: "dendro", scaleStat: "atk", multiplier: 0.695, gauge: 1, icdGroup: "tigh-ca", hits: 12, hitInterval: 0.22 },
          // Q 12発
          { offset: 3.8, label: "造生・蔓纏の矢", category: "burst", element: "dendro", scaleStat: "atk", multiplier: 1.08, gauge: 1, icdGroup: "tigh-q", hits: 12, hitInterval: 0.08 },
        ],
      },
    },
  },

  // ===================== ニィロウ (水 / 片手剣 / 豊穣の核 開花ダメ+400% & 熟知+100 & C1水環18s) =====================
  nilou: {
    defaultMains: { sands: "hpPct", goblet: "hpPct", circlet: "hpPct" },
    subStatPriority: ["hpPct", "em", "er", "cr"],
    comboOverrides: {
      "3e": {
        id: "3e",
        shortLabel: "3E",
        name: "七域の舞 (豊穣の核30s: 開花ダメ最大+400% & 熟知+100 + 水環18s + 水粒子4.5)",
        kind: "skill",
        duration: 1.8,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.6, element: "hydro", count: 4.5 }],
        buffs: [
          {
            id: "nilou-bountiful-core",
            label: "ニィロウ 豊穣の核 (開花ダメ最大+400% & 熟知+100)",
            target: "party",
            startOffset: 0.5,
            duration: 30,
            dynamic: ({ sourceStats }) => ({
              em: 100,
              reactionDmgBonus: {
                bloom: Math.min(400, Math.max(0, (sourceStats.hp - 30000) / 1000) * 9),
              },
            }),
          },
        ],
        hits: [
          { offset: 0.27, label: "七域の舞", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0601, gauge: 1, icdGroup: "nilou-e" },
          { offset: 0.62, label: "旋舞1", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0587, gauge: 1, icdGroup: "nilou-e" },
          { offset: 1.05, label: "旋舞2", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.0713, gauge: 1, icdGroup: "nilou-e" },
          { offset: 1.55, label: "水輪", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.1292, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "nilou-water-ring",
            label: "天を滌ぐ水環",
            // nilou/skill.go: 0.5s毎判定・ICD 1.9s、C1で18s持続 -> 約9〜10回水1U付着
            startOffset: 2.2,
            interval: 1.95,
            count: 9,
            hit: { label: "水環付着", category: "skill", element: "hydro", scaleStat: "hp", multiplier: 0.001, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      q: {
        id: "q",
        shortLabel: "Q",
        name: "浮蓮の舞・遠夢聆泉 (HP18.4%+22.5% + 水付着×2)",
        kind: "burst",
        duration: 1.85,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.25, label: "浮蓮の舞", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.3318, gauge: 1, icdGroup: "none" },
          { offset: 3.15, label: "永世の流転", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.4055, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== 珊瑚宮心海 (水 / 法器 / 開花ドライバー: 会心率-100%・化海月リフレッシュ・C1魚影) =====================
  kokomi: {
    passive: () => ({
      cr: -100, // 固有天賦: 会心率-100% / 治癒バフ+25%
    }),
    comboOverrides: {
      e: {
        id: "e",
        shortLabel: "E",
        name: "海月の誓い (2s毎水付着 + 水粒子4)",
        kind: "skill",
        duration: 0.65,
        cooldown: 20,
        cdGroup: "skill",
        particles: [
          { offset: 2.0, element: "hydro", count: 1 },
          { offset: 4.0, element: "hydro", count: 1 },
          { offset: 6.0, element: "hydro", count: 1 },
          { offset: 8.0, element: "hydro", count: 1 },
        ],
        hits: [
          { offset: 0.4, label: "化海月", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.965, gauge: 1, icdGroup: "none" },
        ],
        offFields: [
          {
            id: "kokomi-jellyfish",
            label: "化海月 水付着",
            startOffset: 2.0,
            interval: 2.0,
            count: 6,
            hit: { label: "化海月波紋", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.965, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      q_3n3: {
        id: "q_3n3",
        shortLabel: "Q 5N3D",
        name: "海人の羽衣 5×N3D (化海月更新 + 通常標準ICD + C1魚影5発)",
        kind: "burst",
        duration: 8.78,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 0.82, label: "海人の羽衣", category: "burst", element: "hydro", scaleStat: "hp", multiplier: 0.1875, gauge: 2, icdGroup: "none" },
          // 本家 KQMsim Config: 5 × (N1 14f, N2 30f, N3 26f, Dash 20f) = 1.50s/セット (通常は標準ICD 2.5s/3hit で草下地を維持!)
          { offset: 1.48, label: "羽衣N1", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.145, gauge: 1, icdGroup: "kokomi-na", hits: 5, hitInterval: 1.50 },
          { offset: 1.72, label: "羽衣N2", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.145, gauge: 1, icdGroup: "kokomi-na", hits: 5, hitInterval: 1.50 },
          { offset: 2.15, label: "羽衣N3", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.165, gauge: 1, icdGroup: "kokomi-na", hits: 5, hitInterval: 1.50 },
          // 心海C1: 羽衣中のN3ごとに魚影(最大HP30%, ICDなし1U水付着!)
          { offset: 2.32, label: "C1魚影 (水1U)", category: "normal", element: "hydro", scaleStat: "hp", multiplier: 0.30, gauge: 1, icdGroup: "none", hits: 5, hitInterval: 1.50 },
        ],
        offFields: [
          // 心海A1: Q発動で化海月の継続時間を12sリフレッシュ!
          {
            id: "kokomi-jellyfish",
            label: "化海月 (Q延長)",
            startOffset: 2.0,
            interval: 2.0,
            count: 6,
            hit: { label: "化海月波紋", category: "skill", element: "hydro", scaleStat: "atk", multiplier: 1.965, gauge: 1, icdGroup: "none" },
          },
        ],
      },
      n2c: {
        id: "n2c",
        shortLabel: "N2C",
        name: "通常2段 + 重撃 (開花トリガー水付着)",
        kind: "charged",
        duration: 1.75,
        hits: [
          { offset: 0.25, label: "通常1", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.23, gauge: 1, icdGroup: "kokomi-na" },
          { offset: 0.55, label: "通常2", category: "normal", element: "hydro", scaleStat: "atk", multiplier: 1.11, gauge: 1, icdGroup: "kokomi-na" },
          { offset: 1.35, label: "重撃 (水1U)", category: "charged", element: "hydro", scaleStat: "atk", multiplier: 2.67, gauge: 1, icdGroup: "none" },
        ],
      },
    },
  },

  // ===================== 魈 (風 / 長柄 / 2E粒子6〜9 + 靖妖儺舞11落下: 落下ダメ+110%) =====================
  xiao: {
    constellationEnergy: (cons) => (cons >= 1 ? 15 : 0), // C1: 追加1回スキル分の粒子獲得相当
    comboOverrides: {
      "2e": {
        id: "2e",
        shortLabel: "2E",
        name: "風輪両立×2 (455%×2 + 風粒子6)",
        kind: "skill",
        duration: 0.9,
        cooldown: 10,
        cdGroup: "skill",
        particles: [
          { offset: 0.35, element: "anemo", count: 3 },
          { offset: 0.75, element: "anemo", count: 3 },
        ],
        hits: [
          { offset: 0.3, label: "風輪両立(1)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 4.55, gauge: 1, icdGroup: "none" },
          { offset: 0.7, label: "風輪両立(2)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 4.55, gauge: 1, icdGroup: "none" },
        ],
      },
      q_10p: {
        id: "q_10p",
        shortLabel: "Q 12落下",
        name: "靖妖儺舞 (本家12高空落下: 404%×12 + 衝突162%×6, 落下ダメ+110%)",
        kind: "burst",
        duration: 13.4,
        cooldown: 18,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "xiao-q-buff",
            label: "靖妖儺舞 (落下ダメ+95% + A1平均+15%)",
            target: "self",
            startOffset: 0.2,
            duration: 15,
            stats: { dmgBonus: { plunge: 95, all: 15 } },
          },
        ],
        hits: [
          { offset: 1.2, label: "靖妖高空落下", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 4.0402, gauge: 1, icdGroup: "none", hits: 12, hitInterval: 1.02 },
          { offset: 1.1, label: "落下衝突ダメ", category: "plunge", element: "anemo", scaleStat: "atk", multiplier: 1.617, gauge: 0, icdGroup: "none", hits: 6, hitInterval: 2.04 },
        ],
      },
    },
  },
};
