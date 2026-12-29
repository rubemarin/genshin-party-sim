import type { CharacterDef, ComboActionDef } from "../../../types/sim";

/**
 * 青枰 (Qingping - v7.3.51 新規 ★4 氷 / 法器 / 啓導・洞陰)
 * gi.nanoka.cc v7.3.51 仕様準拠:
 * - E (逐鹿合戦): 楸枰15s(C1:21s), CT15s, 138.2% 氷 + 氷粒子3
 *   - 領域内に出場攻撃(1.5s毎)/控え攻撃(1.0s毎)/C1(3s毎)で白子落下→4枚消費で「提子」(216%氷範囲, 初回黒子敵+403.2%)
 * - Q (鳳翼の勢): CT18s, 60族, 354.2% 氷 + 楸枰内に白子4個即落下(即提子発動) + A4(次提子にATK444%実数加算)
 * - A1 (知幾): 白子落下毎に与ダメ/CR/ER各+4%(最大4層, 小合儀6層, C6:150%→各+6%/最大+36%)
 * - 固有4 (啓導・咸臨): 洞陰キャラ / 小合儀: 知幾上限6層 / 大合儀: 他全啓導キャラが知幾バフの75%獲得
 * - C1: 楸枰+6s(21s) & 3s毎白子+1 / C2: 提子毎与ダメ+25%(最大3層) / C4: 白子落下でエネ+5(6s毎) / C6: 知幾150%
 */
function buildQingpingCombos(cons: number): ComboActionDef[] {
  const eMult = cons >= 3 ? 1.1806 : 1.0;
  const qMult = cons >= 5 ? 1.1806 : 1.0;

  return [
    {
      id: "e",
      shortLabel: "E",
      name: "逐鹿合戦 (138.2% + 楸枰15s/C1:21s + 白子4枚毎提子216%・初回黒子+403.2% + 氷粒子3)",
      kind: "skill",
      duration: 0.5,
      cancelDuration: { dash: 0.38, jump: 0.38 },
      cooldown: 15,
      cdGroup: "skill",
      particles: [{ offset: 0.4, element: "cryo", count: 3 }],
      hits: [
        {
          offset: 0.35,
          label: "逐鹿合戦",
          category: "skill",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((1.382 * eMult).toFixed(4)),
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "鳳翼の勢 (354.2% + 白子4個落下→即提子 + A4次提子ATK444%加算)",
      kind: "burst",
      duration: 1.4,
      cancelDuration: { dash: 1.2, jump: 1.2 },
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      hits: [
        {
          offset: 0.9,
          label: "鳳翼の勢",
          category: "burst",
          element: "cryo",
          scaleStat: "atk",
          multiplier: Number((3.542 * qMult).toFixed(4)),
          gauge: 2,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (238.0% 氷範囲)",
      kind: "charged",
      duration: 0.85,
      cancelDuration: { dash: 0.65, jump: 0.65 },
      hits: [
        {
          offset: 0.6,
          label: "重撃",
          category: "charged",
          element: "cryo",
          scaleStat: "atk",
          multiplier: 2.38,
          gauge: 1,
          icdGroup: "none",
        },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 N(x) (1〜3段 氷)",
      kind: "normal",
      duration: 0.35,
      hits: [
        { offset: 0.2, label: "通常1段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.803, gauge: 1, icdGroup: "qingping-na" },
      ],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.2, label: "通常1段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.803, gauge: 1, icdGroup: "qingping-na" }],
        },
        {
          stepDuration: 0.38,
          hits: [{ offset: 0.22, label: "通常2段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.664, gauge: 1, icdGroup: "qingping-na" }],
        },
        {
          stepDuration: 0.58,
          hits: [{ offset: 0.35, label: "通常3段", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.066, gauge: 1, icdGroup: "qingping-na" }],
        },
      ],
    },
  ];
}

export const qingping: CharacterDef = {
  id: "qingping",
  name: "青枰(v2)",
  enName: "Qingping (v2)",
  element: "cryo",
  weaponType: "catalyst",
  rarity: 4,
  icon: "assets/characters/qingping.webp",
  energyCost: 60,
  base: {
    hp: 9081,
    atk: 268,
    def: 570,
    em: 0,
  },
  ascension: {
    atkPct: 24,
  },
  defaultWeaponId: "thewidsith",
  defaultArtifactId: "goldentroupe",
  defaultMains: {
    sands: "atkPct",
    goblet: "cryoDmg",
    circlet: "cr",
  },
  subStatPriority: ["cr", "cd", "atkPct", "er"],
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0),
  combos: buildQingpingCombos(0),
  getCombos: buildQingpingCombos,
};
