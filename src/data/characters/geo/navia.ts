import type { CharacterDef } from "../../../types/sim";

export const navia: CharacterDef = {
  id: "navia",
  name: "ナヴィア",
  enName: "Navia",
  element: "geo",
  weaponType: "claymore",
  rarity: 5,
  icon: "assets/characters/navia.png",
  energyCost: 60,
  base: {
      "hp": 12650.03,
      "atk": 351.59,
      "def": 793.15,
      "em": 0
    },
  ascension: {
      "cd": 38.4
    },
  defaultWeaponId: "verdict",
  defaultArtifactId: "nighttimewhispersintheechoingwoods",
  defaultMains: {
      "sands": "atkPct",
      "goblet": "geoDmg",
      "circlet": "cr"
    },
  subStatPriority: [
      "cr",
      "cd",
      "atkPct",
      "er"
    ],
  passive: ({ partyElements }) => {
    const phecCount = Math.min(
      2,
      (partyElements ?? []).filter(
        (e) => e === "pyro" || e === "hydro" || e === "cryo" || e === "electro",
      ).length,
    );
    return {
      atkPct: phecCount * 20, // A4: 炎水氷雷1名毎に攻撃+20%(最大40%)
      // A1(岩付与＆通常+40% 4秒)・C2(裂晶消費CR+12%/層)・C6(超過CD+45%/層)はエンジン側で動的適用
    };
  },
  constellationEnergy: (cons) => (cons >= 1 ? 18 : 0), // C1: 裂晶消費でエネルギー回復(最大9×2回)
  combos: [
    {
        id: "e",
        shortLabel: "E",
        name: "セレモニアル・クリスタルショット (所持裂晶の欠片0〜6層に応じて弾数5〜11発＆倍率動的変動 + 4秒岩付与)",
        kind: "skill",
        duration: 0.7,
        cooldown: 4.5, // 本家2チャージ(9s×2)相当
        cdGroup: "skill",
        particles: [
          {
            offset: 0.4,
            element: "geo",
            count: 3.5,
          },
        ],
        hits: [
          {
            offset: 0.35,
            label: "セレモニアル・クリスタルショット",
            category: "skill",
            element: "geo",
            scaleStat: "atk",
            multiplier: 7.1064,
            gauge: 1,
            icdGroup: "none",
          },
        ],
      },
    {
        id: "q",
        shortLabel: "Q",
        name: "晴天を衝く霰弾のサルート (12秒砲撃支援・2.4秒毎に裂晶の欠片+1 + C4岩耐性-20%)",
        kind: "burst",
        duration: 1.55,
        cooldown: 15,
        cdGroup: "burst",
        usesBurstEnergy: true,
        buffs: [
          {
            id: "navia-c4-shred",
            label: "ナヴィアC4: 敵岩耐性-20%",
            target: "party",
            startOffset: 0.85,
            duration: 12,
            dynamic: ({ sourceSlot }) =>
              sourceSlot.constellation >= 4 ? { resShred: { geo: 20 } } : {},
          },
        ],
        hits: [
          {
            offset: 0.85,
            label: "元素爆発",
            category: "burst",
            element: "geo",
            scaleStat: "atk",
            multiplier: 1.3536,
            gauge: 2,
            icdGroup: "none",
          },
        ],
        offFields: [
          {
            id: "navia-q-off",
            label: "ナヴィア 爆発追撃",
            startOffset: 2.56,
            interval: 0.75,
            count: 16,
            hit: {
              label: "ナヴィア 爆発追撃",
              category: "burst",
              element: "geo",
              scaleStat: "atk",
              multiplier: 0.7336,
              gauge: 1,
              icdGroup: "navia-qoff",
            },
          },
        ],
      },
    {
        id: "nx",
        shortLabel: "N(x)",
        name: "通常攻撃 N(x) (1〜4段・E後4秒間はA1で岩元素付与＆ダメ+40%)",
        kind: "normal",
        duration: 0.47,
        hits: [
          {
            offset: 0.38,
            label: "通常1段",
            category: "normal",
            element: "physical",
            scaleStat: "atk",
            multiplier: 1.71814,
            gauge: 0,
            icdGroup: "normal",
          },
        ],
        normalSequence: [
          {
            stepDuration: 28 / 60,
            hits: [
              {
                offset: 23 / 60,
                label: "通常1段",
                category: "normal",
                element: "physical",
                scaleStat: "atk",
                multiplier: 1.71814,
                gauge: 0,
                icdGroup: "normal",
              },
            ],
          },
          {
            stepDuration: 42 / 60,
            hits: [
              {
                offset: 22 / 60,
                label: "通常2段",
                category: "normal",
                element: "physical",
                scaleStat: "atk",
                multiplier: 1.58931,
                gauge: 0,
                icdGroup: "normal",
              },
            ],
          },
          {
            stepDuration: 48 / 60,
            hits: [
              {
                offset: 31 / 60,
                label: "通常3段-1",
                category: "normal",
                element: "physical",
                scaleStat: "atk",
                multiplier: 0.64093,
                gauge: 0,
                icdGroup: "normal",
              },
              {
                offset: 39 / 60,
                label: "通常3段-2",
                category: "normal",
                element: "physical",
                scaleStat: "atk",
                multiplier: 0.64093,
                gauge: 0,
                icdGroup: "normal",
              },
              {
                offset: 48 / 60,
                label: "通常3段-3",
                category: "normal",
                element: "physical",
                scaleStat: "atk",
                multiplier: 0.64093,
                gauge: 0,
                icdGroup: "normal",
              },
            ],
          },
          {
            stepDuration: 65 / 60,
            hits: [
              {
                offset: 41 / 60,
                label: "通常4段",
                category: "normal",
                element: "physical",
                scaleStat: "atk",
                multiplier: 2.45142,
                gauge: 0,
                icdGroup: "normal",
              },
            ],
          },
        ],
      },
  ],
};
