import type { CharacterDef } from "../../../types/sim";
import { HEXEREI_CHAR_IDS } from "../../weapons/utils";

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
    return base.map((cb) => {
      if ((cb.id !== "e" && cb.id !== "q") || !cb.offFields) return cb;
      const offs = cb.offFields.map((of) =>
        of.id === "fischl-oz" ? { ...of, count: ozCount } : of,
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
      return { ...cb, offFields: offs };
    });
  },
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "夜巡りの翼 (オズ12連 + A4落雷80%×10 + 魔導2人バフ)",
        kind: "skill",
        duration: 0.7,
        cooldown: 12,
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
        ],
        hits: [
          { offset: 0.3, label: "オズ召喚", category: "skill", element: "electro", scaleStat: "atk", multiplier: 2.0772, gauge: 1, icdGroup: "none" },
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
        ],
        hits: [
          { offset: 0.4, label: "至夜の幻現・落雷", category: "burst", element: "electro", scaleStat: "atk", multiplier: 3.744, gauge: 2, icdGroup: "none" },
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
  ],
};
