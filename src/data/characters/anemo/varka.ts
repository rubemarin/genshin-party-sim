import type { CharacterDef } from "../../../types/sim";

export const varka: CharacterDef = {
  id: "varka",
  name: "ファルカ",
  enName: "Varka",
  element: "anemo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/varka.webp",
  energyCost: 60,
  base: {
      "hp": 12613.29,
      "atk": 352.79,
      "def": 795.45,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "gestofthemightywolf",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "anemoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct"
    ],
  passive: ({ stats, partyElements, slot }) => {
      const els = partyElements ?? [];
      const anemoCnt = els.filter((e) => e === "anemo").length;
      const phecCounts = (["pyro", "hydro", "electro", "cryo"] as const).map(
        (el) => els.filter((e) => e === el).length,
      );
      const hasDoubleAnemo = anemoCnt >= 2;
      const hasDoubleSamePhec = phecCounts.some((c) => c >= 2);
      // A1: 風2名以上 かつ 同一PHEC2名以上で2.2x、片方のみで1.4x
      const mult = hasDoubleAnemo && hasDoubleSamePhec ? 2.2 : hasDoubleAnemo || hasDoubleSamePhec ? 1.4 : 1.0;
      const a1Dmg = Math.min(25, (stats.atk / 1000) * 10);
      // A4「蒼牙の誓い」(4層=+30%通常/重撃/特殊E) + C6(1層につきCD+20% → 4層=+80%)
      return {
        independentMult: { skill: mult, normal: mult, charged: mult },
        dmgBonus: { all: a1Dmg + 30 },
        cd: slot.constellation >= 6 ? 80 : 0,
      };
    },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "堕ちる烈風 (疾風怒濤12s起動 + 501.1% + 風粒子6)",
        kind: "skill",
        duration: 0.817,
        cooldown: 16,
        cdGroup: "skill",
        particles: [{ offset: 0.667, element: "anemo", count: 6 }],
        buffs: [
          {
            id: "varka-c4-dmg",
            label: "ファルカC4: チーム全員の風＋対応元素ダメ+20% (10s)",
            target: "party",
            startOffset: 0.3,
            duration: 12,
            dynamic: ({ sourceSlot, partyElements }) => {
              if (sourceSlot.constellation < 4) return {};
              const els = partyElements ?? [];
              const prio = (["pyro", "hydro", "electro", "cryo"] as const).find((e) => els.includes(e));
              return {
                dmgBonus: {
                  anemo: 20,
                  ...(prio ? { [prio]: 20 } : {}),
                },
              };
            },
          },
        ],
        hits: [
          { offset: 0.667, label: "堕ちる烈風", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 2.2778, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "我こそ朔風 (1段606.5%対応元素 + 2段326.6%風)",
        kind: "burst",
        duration: 2.267,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        hits: [
          { offset: 1.867, label: "爆発1段(変換)", category: "burst", element: "pyro", scaleStat: "atk", multiplier: 6.0653, gauge: 1, icdGroup: "none" },
          { offset: 2.183, label: "爆発2段(風)", category: "burst", element: "anemo", scaleStat: "atk", multiplier: 3.2659, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "出づる四風 (316.4%対応元素 + 170.4%風)",
        kind: "skill",
        duration: 0.917,
        hits: [
          { offset: 0.567, label: "出づる四風(変換)", category: "skill", element: "pyro", scaleStat: "atk", multiplier: 3.1637, gauge: 1, icdGroup: "none" },
          { offset: 0.717, label: "出づる四風(風)", category: "skill", element: "anemo", scaleStat: "atk", multiplier: 1.7035, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "疾風怒濤重撃 (211.6%対応元素 + 113.9%風)",
        kind: "charged",
        duration: 0.817,
        hits: [
          { offset: 0.683, label: "疾風重撃(変換)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.1161, gauge: 1, icdGroup: "varka-ca-p" },
          { offset: 0.683, label: "疾風重撃(風)", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.1394, gauge: 1, icdGroup: "varka-ca-a" },
        ],
      },
    {
        id: "n1c",
        shortLabel: "N1C",
        name: "疾風 N1→重撃 (1.20s: 疾風N1 + 疾風重撃)",
        kind: "charged",
        duration: 1.2,
        hits: [
          { offset: 0.317, label: "疾風N1(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.6175, gauge: 1, icdGroup: "varka-na-p" },
          { offset: 1.066, label: "疾風重撃(変換)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 2.1161, gauge: 1, icdGroup: "varka-ca-p" },
          { offset: 1.066, label: "疾風重撃(風)", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 1.1394, gauge: 1, icdGroup: "varka-ca-a" },
        ],
      },
    {
        id: "n4",
        shortLabel: "N4",
        name: "疾風通常4段 (2.45s: N1〜N4)",
        kind: "normal",
        duration: 2.45,
        hits: [
          { offset: 0.317, label: "疾風N1(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.6175, gauge: 1, icdGroup: "varka-na-p" },
          { offset: 0.683, label: "疾風N2(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.5927, gauge: 1, icdGroup: "varka-na-a" },
          { offset: 0.85, label: "疾風N2(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1008, gauge: 1, icdGroup: "varka-na-p" },
          { offset: 1.316, label: "疾風N3(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8015, gauge: 1, icdGroup: "varka-na-a" },
          { offset: 1.583, label: "疾風N3(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.4885, gauge: 1, icdGroup: "varka-na-p" },
          { offset: 2.1, label: "疾風N4(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.3697, gauge: 1, icdGroup: "varka-na-p" },
          { offset: 2.183, label: "疾風N4(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.7375, gauge: 1, icdGroup: "varka-na-a" },
        ],
      },
    {
        id: "ca_fang",
        shortLabel: "蒼牙",
        name: "特殊重撃・蒼牙 (168.5%×2対応元素 + 90.7%×2風)",
        kind: "charged",
        duration: 1.0,
        hits: [
          { offset: 0.667, label: "蒼牙(変換)", category: "charged", element: "pyro", scaleStat: "atk", multiplier: 1.6848, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 0.333 },
          { offset: 0.667, label: "蒼牙(風)", category: "charged", element: "anemo", scaleStat: "atk", multiplier: 0.9072, gauge: 1, icdGroup: "none", hits: 2, hitInterval: 0.333 },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "疾風怒濤通常 N(x) (1〜5段・二刀流元素付与)",
        kind: "normal",
        duration: 0.383,
        hits: [
          { offset: 0.317, label: "疾風N1(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.6175, gauge: 1, icdGroup: "varka-na-p" },
        ],
        normalSequence: [
          { stepDuration: 0.383, hits: [{ offset: 0.317, label: "疾風N1(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.6175, gauge: 1, icdGroup: "varka-na-p" }] },
          {
            stepDuration: 0.483,
            hits: [
              { offset: 0.3, label: "疾風N2(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.5927, gauge: 1, icdGroup: "varka-na-a" },
              { offset: 0.467, label: "疾風N2(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.1008, gauge: 1, icdGroup: "varka-na-p" },
            ],
          },
          {
            stepDuration: 0.917,
            hits: [
              { offset: 0.45, label: "疾風N3(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.8015, gauge: 1, icdGroup: "varka-na-a" },
              { offset: 0.717, label: "疾風N3(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.4885, gauge: 1, icdGroup: "varka-na-p" },
            ],
          },
          {
            stepDuration: 0.667,
            hits: [
              { offset: 0.317, label: "疾風N4(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.3697, gauge: 1, icdGroup: "varka-na-p" },
              { offset: 0.4, label: "疾風N4(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.7375, gauge: 1, icdGroup: "varka-na-a" },
            ],
          },
          {
            stepDuration: 1.217,
            hits: [
              { offset: 0.733, label: "疾風N5(変換)", category: "normal", element: "pyro", scaleStat: "atk", multiplier: 1.7235, gauge: 1, icdGroup: "varka-na-p" },
              { offset: 0.75, label: "疾風N5(風)", category: "normal", element: "anemo", scaleStat: "atk", multiplier: 0.928, gauge: 1, icdGroup: "varka-na-a" },
            ],
          },
        ],
      },
  ],
};
