import type { CharacterDef } from "../../../types/sim";

/**
 * カチーナ (Kachina) ★4 岩 / 長柄武器
 * 公式仕様 (Lv10):
 * - E (いけ、ぐるぐるコマちゃん！): DEF参照 157.97%×6(設置追撃) + 岩粒子4, CD20s
 * - Q (さあ、本気出すよ！): DEF参照 692.64%, CD18s + C4領域内味方DEF+20%
 * - A1: 岩ダメ+20% / A4: コマちゃんダメ+DEF20%実数加算
 */
export const kachina: CharacterDef = {
  id: "kachina",
  name: "カチーナ",
  enName: "Kachina",
  element: "geo",
  weaponType: "polearm",
  rarity: 4,
  icon: "assets/characters/kachina.webp",
  energyCost: 70,
  base: { hp: 11799.28, atk: 216.65, def: 792.41, em: 0 },
  ascension: { geoDmg: 24 },
  defaultWeaponId: "favoniuslance",
  defaultArtifactId: "scrolloftheheroofcindercity",
  defaultMains: { sands: "defPct", goblet: "geoDmg", circlet: "cr" },
  subStatPriority: ["cr", "cd", "defPct", "er"],
  passive: ({ stats }) => ({
    dmgBonus: { geo: 20 },
    flatDmg: { skill: stats.def * 0.2 },
  }),
  combos: [
    {
      id: "e",
      shortLabel: "E",
      name: "いけ、ぐるぐるコマちゃん！ (DEF158%×6追撃 + 岩粒子4)",
      kind: "skill",
      duration: 0.6,
      cooldown: 20,
      cdGroup: "skill",
      particles: [{ offset: 1.5, element: "geo", count: 4 }],
      hits: [
        { offset: 0.4, label: "コマちゃん設置", category: "skill", element: "geo", scaleStat: "def", multiplier: 1.5797, gauge: 1, icdGroup: "none" },
      ],
      offFields: [
        {
          id: "kachina-e-off",
          label: "コマちゃん追撃",
          startOffset: 2.0,
          interval: 2.0,
          count: 5,
          hit: { label: "コマちゃん衝撃波", category: "skill", element: "geo", scaleStat: "def", multiplier: 1.5797, gauge: 1, icdGroup: "kachina-e" },
        },
      ],
    },
    {
      id: "q",
      shortLabel: "Q",
      name: "さあ、本気出すよ！ (DEF692.6% + C4味方防御+20%)",
      kind: "burst",
      duration: 1.35,
      cooldown: 18,
      cdGroup: "burst",
      usesBurstEnergy: true,
      buffs: [
        {
          id: "kachina-c4-def",
          label: "カチーナC4: 領域内出場キャラ防御+20%",
          target: "active",
          startOffset: 0.8,
          duration: 12,
          dynamic: ({ sourceSlot }) => (sourceSlot.constellation >= 4 ? { defPct: 20 } : {}),
        },
      ],
      hits: [
        { offset: 0.85, label: "さあ、本気出すよ！", category: "burst", element: "geo", scaleStat: "def", multiplier: 6.9264, gauge: 2, icdGroup: "none" },
      ],
    },
    {
      id: "c",
      shortLabel: "C",
      name: "重撃 (222.7%)",
      kind: "charged",
      duration: 0.85,
      hits: [
        { offset: 0.4, label: "重撃", category: "charged", element: "physical", scaleStat: "atk", multiplier: 2.227, gauge: 0, icdGroup: "kachina-c" },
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
          hits: [{ offset: 0.2, label: "通常1", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.9765, gauge: 0, icdGroup: "kachina-n" }],
        },
        {
          stepDuration: 0.4,
          hits: [{ offset: 0.22, label: "通常2", category: "normal", element: "physical", scaleStat: "atk", multiplier: 0.92, gauge: 0, icdGroup: "kachina-n" }],
        },
        {
          stepDuration: 0.5,
          hits: [{ offset: 0.28, label: "通常3", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.18, gauge: 0, icdGroup: "kachina-n" }],
        },
        {
          stepDuration: 0.75,
          hits: [{ offset: 0.4, label: "通常4", category: "normal", element: "physical", scaleStat: "atk", multiplier: 1.52, gauge: 0, icdGroup: "kachina-n" }],
        },
      ],
    },
  ],
};
