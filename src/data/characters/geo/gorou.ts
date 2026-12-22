import type { CharacterDef } from "../../../types/sim";

/**
 * ゴロー (Gorou) ★4 岩 / 弓
 * 公式仕様 (kqmsim gorou, Lv10):
 * - E (犬坂の遠吠え方円陣): 46F(0.77s) / D・J33F, CD10s (192.96%, 岩粒子2 + 防御実数/岩ダメ+15%/C6岩会心ダメ+10/20/40%)
 * - Q (獣牙突撃陣形戦法): 55F(0.92s) / D42F, CD20s (DEF176.79% + 岩晶崩落DEF110.34%×6 + A1チームDEF+25%)
 * - C (狙い撃ち): 94F(1.57s), 223.2%
 * - N1〜N4: 21/26/43/55F
 */
export const gorou: CharacterDef = {
  id: "gorou",
  name: "ゴロー",
  enName: "Gorou",
  element: "geo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/gorou.webp",
  energyCost: 80,
  base: { hp: 9569.93, atk: 182.66, def: 648.4, em: 0 },
  ascension: { geoDmg: 24 },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "noblesseoblige",
  defaultMains: { sands: "er", goblet: "defPct", circlet: "cr" },
  subStatPriority: ["er", "defPct", "cr"],
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "犬坂の遠吠え方円陣 (193.0% + 岩粒子2 + 防御実数/岩ダメ+15%/C6岩会心ダメ)",
      kind: "skill",
      duration: 0.77,
      cancelDuration: { dash: 0.55, jump: 0.55 },
      cooldown: 10,
      cdGroup: "skill",
      particles: [{ offset: 0.57, element: "geo", count: 2 }],
      hits: [
        { offset: 0.57, label: "犬坂の遠吠え方円陣", category: "skill", element: "geo", scaleStat: "atk", multiplier: 1.9296, gauge: 1, icdGroup: "none" },
      ],
      buffs: [
        {
          id: "gorou-e-buff",
          label: "ゴロー E/Qバフ (岩1:防御実数 / 岩3:岩ダメ+15% / C6岩会心ダメ+10/20/40%)",
          target: "active",
          startOffset: 0.25,
          duration: 12,
          dynamic: ({ sourceSlot, targetSlot, partySlots, partyElements }) => {
            const els = partyElements ?? [];
            const geoCnt = els.filter((e) => e === "geo").length;
            const defFlat = sourceSlot.constellation >= 3 ? 438 : 371;
            const tIdx = partySlots.findIndex((s) => s.charId === targetSlot.charId);
            const isGeo = tIdx >= 0 && els[tIdx] === "geo";
            const c6Cd =
              sourceSlot.constellation >= 6 && isGeo
                ? geoCnt >= 3
                  ? 40
                  : geoCnt === 2
                    ? 20
                    : 10
                : 0;
            return {
              defFlat,
              ...(geoCnt >= 3 ? { dmgBonus: { geo: 15 } } : {}),
              ...(c6Cd > 0 ? { cd: c6Cd } : {}),
            };
          },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "獣牙突撃陣形戦法 (DEF176.8% + 岩晶崩落DEF110.3%×6 + A1チーム防御+25%)",
      kind: "burst",
      duration: 0.92,
      cancelDuration: { dash: 0.7, jump: 0.72 },
      cooldown: 20,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "gorou-a1-def",
          label: "ゴローA1: チーム防御力+25%",
          target: "party",
          startOffset: 0.5,
          duration: 12,
          stats: { defPct: 25 },
        },
      ],
      hits: [
        { offset: 0.52, label: "獣牙突撃陣形戦法", category: "burst", element: "geo", scaleStat: "def", multiplier: 1.7679, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "gorou-q-collapse",
          label: "岩晶崩落",
          startOffset: 2.0,
          interval: 1.5,
          count: 6,
          hit: { label: "岩晶崩落", category: "burst", element: "geo", scaleStat: "def", multiplier: 1.1034, gauge: 1, icdGroup: "gorou-q" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.57,
      cancelDuration: { dash: 1.43, jump: 1.43 },
      hits: [
        { offset: 1.43, label: "狙い撃ち", category: "charged", element: "geo", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N4 可変段数)",
      kind: "normal",
      duration: 0.35,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.35,
          hits: [{ offset: 0.28, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7463, gauge: 0, icdGroup: "gorou-n" }],
        },
        {
          stepDuration: 0.43,
          hits: [{ offset: 0.2, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.7344, gauge: 0, icdGroup: "gorou-n" }],
        },
        {
          stepDuration: 0.72,
          hits: [{ offset: 0.45, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9775, gauge: 0, icdGroup: "gorou-n" }],
        },
        {
          stepDuration: 0.92,
          hits: [{ offset: 0.52, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1662, gauge: 0, icdGroup: "gorou-n" }],
        },
      ],
    },
  ],
};
