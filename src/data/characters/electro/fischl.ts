import type { CharacterDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

/**
 * フィッシュル (Fischl) ★4 雷 / 弓
 * 公式仕様 (kqmsim fischl, Lv10):
 * - E (夜巡りの翼): 42F(0.70s) / D14F / J16F (オズ召喚207.79% + 連撃159.84%×10/C6:12 + A4断罪の雷影80%×10 + C6協同30% + 魔導バフ)
 * - Q (至夜の幻現): 1.05s, CD15s (374.4% + オズ再召喚)
 * - C (狙い撃ち): 96F(1.60s), 223.2%
 * - N1〜N5: 25/22/38/32/67F
 */
export const fischl: CharacterDef = {
  id: "fischl",
  name: "フィッシュル",
  enName: "Fischl",
  element: "electro",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/fischl.png",
  energyCost: 60,
  base: { hp: 9189.3, atk: 244.26, def: 593.79, em: 0 },
  ascension: { atkPct: 24 },
  defaultWeaponId: "rainbowserpentsrainbow",
  defaultArtifactId: "goldentroupe",
  defaultMains: { sands: "atkPct", goblet: "electroDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "atkPct", "em"],
  getCombos: (cons) => {
    const base = fischl.combos;
    const ozCount = cons >= 6 ? 12 : 10;
    const eMult = cons >= 3 ? 1.1806 : 1.0;
    const qMult = cons >= 5 ? 1.1806 : 1.0;
    return base.map((cb) => {
      if (cb.id === "e") {
        const hits = cb.hits.map((h) => ({
          ...h,
          multiplier: Number((h.multiplier * eMult).toFixed(4)),
        }));
        if (cons >= 2) {
          hits.push({
            offset: 0.3,
            label: "聖裁の羽根 (C2)",
            category: "skill",
            element: "electro",
            scaleStat: "atk",
            multiplier: 2.0,
            gauge: 0,
            icdGroup: "none",
          });
        }
        const offs = (cb.offFields ?? []).map((of) =>
          of.id === "fischl-oz"
            ? {
                ...of,
                count: ozCount,
                hit: {
                  ...of.hit,
                  multiplier: Number((of.hit.multiplier * eMult).toFixed(4)),
                },
              }
            : of,
        );
        if (cons >= 6) {
          offs.push({
            id: "fischl-c6",
            label: "C6 オズ協同追撃",
            startOffset: 1.3,
            interval: 1.0,
            count: 10,
            requiresNormalAttack: true,
            hit: {
              label: "C6 オズ追撃",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 0.3,
              gauge: 1,
              icdGroup: "fischl-oz",
            },
          });
        }
        return { ...cb, hits, offFields: offs };
      }
      if (cb.id === "q") {
        const hits = cb.hits.map((h) => ({
          ...h,
          multiplier: Number((h.multiplier * qMult).toFixed(4)),
        }));
        if (cons >= 4) {
          hits.push({
            offset: 0.2,
            label: "皇女綺譚集 (C4)",
            category: "burst",
            element: "electro",
            scaleStat: "atk",
            multiplier: 2.22,
            gauge: 1,
            icdGroup: "none",
          });
        }
        const offs = (cb.offFields ?? []).map((of) =>
          of.id === "fischl-oz"
            ? {
                ...of,
                count: ozCount,
                hit: {
                  ...of.hit,
                  multiplier: Number((of.hit.multiplier * eMult).toFixed(4)),
                },
              }
            : of,
        );
        if (cons >= 6) {
          offs.push({
            id: "fischl-c6",
            label: "C6 オズ協同追撃",
            startOffset: 1.3,
            interval: 1.0,
            count: 10,
            requiresNormalAttack: true,
            hit: {
              label: "C6 オズ追撃",
              category: "skill",
              element: "electro",
              scaleStat: "atk",
              multiplier: 0.3,
              gauge: 1,
              icdGroup: "fischl-oz",
            },
          });
        }
        return { ...cb, hits, offFields: offs };
      }
      return cb;
    });
  },
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "夜巡りの翼 (オズ10〜12連 + A4落雷80%×10 + C2追加200% + 魔導2人バフ)",
      kind: "skill",
      duration: 0.7,
      cancelDuration: { dash: 0.23, jump: 0.27 },
      cooldown: 25,
      cdGroup: "skill",
      buffs: [
        {
          id: "fischl-hexerei-buff",
          label: "フィッシュル魔導共鳴 (過負荷攻撃+22.5〜45% / 感電熟知+90〜180)",
          target: "active",
          startOffset: 0.3,
          duration: 14,
          dynamic: ({ sourceSlot, partySlots, partyElements }) => {
            const hexCnt = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
            if (hexCnt < 2) return {};
            const mult = sourceSlot.constellation >= 6 ? 2.0 : 1.0;
            const hasPyro = (partyElements ?? []).includes("pyro");
            const hasHydro = (partyElements ?? []).includes("hydro");
            return {
              atkPct: hasPyro ? 22.5 * mult : 0,
              em: hasHydro ? 90 * mult : 0,
            };
          },
        },
        {
          id: "fischl-hexerei-buff-self",
          label: "フィッシュル魔導共鳴・本人 (過負荷攻撃+22.5〜45% / 感電熟知+90〜180)",
          target: "self",
          startOffset: 0.3,
          duration: 14,
          dynamic: ({ sourceSlot, partySlots, partyElements }) => {
            const hexCnt = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
            if (hexCnt < 2) return {};
            const mult = sourceSlot.constellation >= 6 ? 2.0 : 1.0;
            const hasPyro = (partyElements ?? []).includes("pyro");
            const hasHydro = (partyElements ?? []).includes("hydro");
            return {
              atkPct: hasPyro ? 22.5 * mult : 0,
              em: hasHydro ? 90 * mult : 0,
            };
          },
        },
      ],
      hits: [
        { offset: 0.3, label: "オズ召喚", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.0779, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "fischl-oz",
          label: "オズ連撃",
          startOffset: 1.0,
          interval: 1.0,
          count: 12,
          particlePerTick: { element: "electro", count: 0.67 },
          hit: { label: "オズ攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5984, gauge: 1, icdGroup: "fischl-oz" },
        },
        {
          id: "fischl-a4",
          label: "A4 断罪の雷影",
          startOffset: 1.4,
          interval: 1.2,
          count: 10,
          hit: { label: "断罪の雷影 (A4)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "至夜の幻現 (オズ再召喚 + A4断罪の雷影 + 魔導共鳴バフ)",
      kind: "burst",
      duration: 1.05,
      cooldown: 15,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "fischl-hexerei-buff",
          label: "フィッシュル魔導共鳴 (過負荷攻撃+22.5〜45% / 感電熟知+90〜180)",
          target: "active",
          startOffset: 0.4,
          duration: 14,
          dynamic: ({ sourceSlot, partySlots, partyElements }) => {
            const hexCnt = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
            if (hexCnt < 2) return {};
            const mult = sourceSlot.constellation >= 6 ? 2.0 : 1.0;
            const hasPyro = (partyElements ?? []).includes("pyro");
            const hasHydro = (partyElements ?? []).includes("hydro");
            return {
              atkPct: hasPyro ? 22.5 * mult : 0,
              em: hasHydro ? 90 * mult : 0,
            };
          },
        },
        {
          id: "fischl-hexerei-buff-self",
          label: "フィッシュル魔導共鳴・本人 (過負荷攻撃+22.5〜45% / 感電熟知+90〜180)",
          target: "self",
          startOffset: 0.4,
          duration: 14,
          dynamic: ({ sourceSlot, partySlots, partyElements }) => {
            const hexCnt = partySlots.filter((s) => HEXEREI_CHAR_IDS.has(s.charId)).length;
            if (hexCnt < 2) return {};
            const mult = sourceSlot.constellation >= 6 ? 2.0 : 1.0;
            const hasPyro = (partyElements ?? []).includes("pyro");
            const hasHydro = (partyElements ?? []).includes("hydro");
            return {
              atkPct: hasPyro ? 22.5 * mult : 0,
              em: hasHydro ? 90 * mult : 0,
            };
          },
        },
      ],
      hits: [
        { offset: 0.3, label: "至夜の幻現・落雷", category: "burst", element: "electro", scaleStat: "atk", multiplier: 3.744, gauge: 2, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "fischl-oz",
          label: "オズ連撃 (Q召喚)",
          startOffset: 1.1,
          interval: 1.0,
          count: 12,
          particlePerTick: { element: "electro", count: 0.67 },
          hit: { label: "オズ攻撃", category: "skill", element: "electro", scaleStat: "atk", multiplier: 1.5984, gauge: 1, icdGroup: "fischl-oz" },
        },
        {
          id: "fischl-a4",
          label: "A4 断罪の雷影",
          startOffset: 1.5,
          interval: 1.2,
          count: 10,
          hit: { label: "断罪の雷影 (A4)", category: "skill", element: "electro", scaleStat: "atk", multiplier: 0.8, gauge: 1, icdGroup: "none" },
        },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃・狙い撃ち (223.2%)",
      kind: "charged",
      duration: 1.6,
      cancelDuration: { dash: 1.43, jump: 1.43 },
      hits: [
        { offset: 1.43, label: "狙い撃ち", category: "charged", element: "electro", scaleStat: "atk", multiplier: 2.232, gauge: 1, icdGroup: "none" },
      ],
    },
    {
      id: "n",
      shortLabel: "N(x)",
      name: "通常攻撃 (N1〜N5 可変段数)",
      kind: "normal",
      duration: 0.42,
      hits: [],
      normalSequence: [
        {
          stepDuration: 0.42,
          hits: [{ offset: 0.25, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.8721, gauge: 0, icdGroup: "fischl-n" }],
        },
        {
          stepDuration: 0.37,
          hits: [{ offset: 0.18, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9248, gauge: 0, icdGroup: "fischl-n" }],
        },
        {
          stepDuration: 0.63,
          hits: [{ offset: 0.4, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1492, gauge: 0, icdGroup: "fischl-n" }],
        },
        {
          stepDuration: 0.53,
          hits: [{ offset: 0.43, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.1407, gauge: 0, icdGroup: "fischl-n" }],
        },
        {
          stepDuration: 1.12,
          hits: [{ offset: 0.35, label: "通常5", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.4246, gauge: 0, icdGroup: "fischl-n" }],
        },
      ],
    },
  ],
};
