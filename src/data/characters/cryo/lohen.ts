import type { CharacterDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

export const lohen: CharacterDef = {
  id: "lohen",
  name: "ローエン",
  enName: "Lohen",
  element: "cryo",
  weaponType: "polearm",
  rarity: 5,
  icon: "assets/characters/lohen.webp",
  energyCost: 60,
  base: {
      "hp": 12858.21,
      "atk": 344.42,
      "def": 783.93,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "disasterandremorse",
  defaultArtifactId: "adaycarvedfromrisingwinds",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "cryoDmg",
      "circlet": "cd"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "em"
    ],
  passive: ({ partySlots }) => {
      // A4「秀逸なる戯言」: 氷反応で自身＆他キャラ攻撃力+15%
      // 魔導秘儀: チームに魔導キャラ2名以上で通常・重撃ダメ+40%
      const hexCount = (partySlots ?? []).filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
      return {
        atkPct: 15,
        ...(hexCount >= 2 ? { dmgBonus: { normal: 40, charged: 40 } } : {}),
      };
    },
  constellationEnergy: (cons) => (cons >= 4 ? 15 : 0),
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "掟破りの奇兵 (奇策状態13s起動 + 氷粒子4)",
        kind: "skill",
        duration: 0.35,
        cooldown: 18,
        cdGroup: "skill",
        particles: [{ offset: 0.4, element: "cryo", count: 4 }],
        buffs: [
          {
            id: "lohen-a4-team",
            label: "ローエンA4(秀逸なる戯言): 味方攻撃力+15% (8s)",
            target: "party",
            startOffset: 0.2,
            duration: 13,
            dynamic: ({ targetSlot }) => ({
              atkPct: targetSlot.charId !== "lohen" ? 15 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.35, label: "掟破りの奇兵", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.6009, gauge: 1, icdGroup: "none" },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "制裁の刻 (213.8%×6 × 闘争心1.4x / C1:最大2.2x / 奇策+1.65s延長)",
        kind: "burst",
        duration: 2.15,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "lohen-c2-em",
            label: "ローエンC2(破邪の刃): 他キャラ熟知+200 (8s)",
            target: "party",
            startOffset: 1.2,
            duration: 8,
            dynamic: ({ sourceSlot, targetSlot }) => ({
              em: sourceSlot.constellation >= 2 && targetSlot.charId !== "lohen" ? 200 : 0,
            }),
          },
        ],
        hits: [
          { offset: 0.75, label: "制裁の刻", category: "burst", element: "cryo", scaleStat: "atk", multiplier: 2.9938, gauge: 1, icdGroup: "lohen-q", hits: 6, hitInterval: 0.12 },
        ],
      },
    {
        id: "e_combo",
        shortLabel: "E 連撃",
        name: "奇策氷刃連撃 (N1C×9 + 魂を穿つ痛み×2 / 気の赴くままにLv+1込 + 氷粒子5)",
        kind: "normal",
        duration: 10.62,
        cooldown: 18,
        cdGroup: "skill",
        particles: [
          { offset: 1.0, element: "cryo", count: 2 },
          { offset: 4.0, element: "cryo", count: 2 },
          { offset: 7.0, element: "cryo", count: 1 },
        ],
        buffs: [
          {
            id: "lohen-a4-team",
            label: "ローエンA4(秀逸なる戯言): 味方攻撃力+15%",
            target: "party",
            startOffset: 0.2,
            duration: 13,
            dynamic: ({ targetSlot }) => ({
              atkPct: targetSlot.charId !== "lohen" ? 15 : 0,
            }),
          },
          {
            id: "lohen-c2-em",
            label: "ローエンC2(破邪の刃): 他キャラ熟知+200 (8s)",
            target: "party",
            startOffset: 1.5,
            duration: 12,
            dynamic: ({ sourceSlot, targetSlot }) => ({
              em: sourceSlot.constellation >= 2 && targetSlot.charId !== "lohen" ? 200 : 0,
            }),
          },
        ],
        hits: [
          // N1 (Lv11相当 171.4%) × 9 + 重撃2連 (Lv11相当 209.1% × 2) × 9
          { offset: 0.4, label: "氷刃 N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.714, gauge: 1, icdGroup: "lohen-na", hits: 9, hitInterval: 0.85 },
          { offset: 0.65, label: "氷刃重撃(1)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.091, gauge: 1, icdGroup: "lohen-ca", hits: 9, hitInterval: 0.85 },
          { offset: 0.85, label: "氷刃重撃(2)", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 2.091, gauge: 1, icdGroup: "lohen-ca", hits: 9, hitInterval: 0.85 },
          // 魂を穿つ痛み (Lv11相当 114%×4 × 闘争心1.4倍 = 159.6%×4) × 2回
          { offset: 1.2, label: "魂を穿つ痛み", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.596, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
          { offset: 5.2, label: "魂を穿つ痛み", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.596, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
        ],
      },
    {
        id: "se",
        shortLabel: "sE",
        name: "魂を穿つ痛み (108.0%×4 × 闘争心1.4x / C1:2.2x)",
        kind: "skill",
        duration: 0.75,
        hits: [
          { offset: 0.2, label: "魂を穿つ痛み", category: "skill", element: "cryo", scaleStat: "atk", multiplier: 1.512, gauge: 1, icdGroup: "lohen-e", hits: 4, hitInterval: 0.12 },
        ],
      },
    {
        id: "n",
        shortLabel: "N(x)",
        name: "奇策通常攻撃 N(x) (1〜5段・氷元素付与)",
        kind: "normal",
        duration: 0.35,
        hits: [
          { offset: 0.2, label: "奇策N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6009, gauge: 1, icdGroup: "lohen-na" },
        ],
        normalSequence: [
          { stepDuration: 0.35, hits: [{ offset: 0.2, label: "奇策N1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6009, gauge: 1, icdGroup: "lohen-na" }] },
          { stepDuration: 0.38, hits: [{ offset: 0.2, label: "奇策N2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6736, gauge: 1, icdGroup: "lohen-na" }] },
          { stepDuration: 0.52, hits: [{ offset: 0.16, label: "奇策N3", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 0.7537, gauge: 1, icdGroup: "lohen-na", hits: 3, hitInterval: 0.1 }] },
          { stepDuration: 0.48, hits: [{ offset: 0.26, label: "奇策N4", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 2.2305, gauge: 1, icdGroup: "lohen-na" }] },
          {
            stepDuration: 0.62,
            hits: [
              { offset: 0.22, label: "奇策N5-1", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.0929, gauge: 1, icdGroup: "lohen-na" },
              { offset: 0.42, label: "奇策N5-2", category: "normal", element: "cryo", scaleStat: "atk", multiplier: 1.6393, gauge: 1, icdGroup: "lohen-na" },
            ],
          },
        ],
      },
    {
        id: "ca",
        shortLabel: "C",
        name: "奇策重撃 (195.3%×2・氷元素付与)",
        kind: "charged",
        duration: 0.65,
        hits: [
          { offset: 0.25, label: "奇策重撃", category: "charged", element: "cryo", scaleStat: "atk", multiplier: 1.9533, gauge: 1, icdGroup: "lohen-ca", hits: 2, hitInterval: 0.16 },
        ],
      },
  ],
};
