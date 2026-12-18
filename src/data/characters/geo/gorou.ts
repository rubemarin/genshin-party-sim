import type { CharacterDef } from "../../../types/sim";

export const gorou: CharacterDef = {
  id: "gorou",
  name: "ゴロー",
  enName: "Gorou",
  element: "geo",
  weaponType: "bow",
  rarity: 4,
  icon: "assets/characters/gorou.webp",
  energyCost: 80,
  base: {
      "hp": 9569.93,
      "atk": 182.66,
      "def": 648.4,
      "em": 0
    },
  ascension: {
      "geoDmg": 24
    },
  defaultWeaponId: "favoniuswarbow",
  defaultArtifactId: "noblesseoblige",
  defaultMains: {
      "sands": "er",
      "goblet": "defPct",
      "circlet": "cr"
    },
  subStatPriority: [
      "er",
      "defPct",
      "cr"
    ],
  combos: [
    {
        "id": "e",
        "shortLabel": "E",
        "name": "犬坂の遠吠え方円陣 (Lv10公式倍率)",
        "kind": "skill",
        "duration": 0.77,
        "cooldown": 10,
        "cdGroup": "skill",
        "particles": [
          {
            "offset": 0.4,
            "element": "geo",
            "count": 2
          }
        ],
        "hits": [
          {
            "offset": 0.35,
            "label": "犬坂の遠吠え方円陣",
            "category": "skill",
            "element": "geo",
            "scaleStat": "atk",
            "multiplier": 1.9296,
            "gauge": 1,
            "icdGroup": "none"
          }
        ],
        "buffs": [
          {
            "id": "gorou-e-buff",
            "label": "ゴロー E/Qバフ (岩1:防御実数 / 岩3:岩ダメ+15% / C6岩会心ダメ+10/20/40%)",
            "target": "active",
            "startOffset": 0.25,
            "duration": 12,
            "dynamic": ({ sourceSlot, targetSlot, partySlots, partyElements }) => {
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
          }
        ]
      },
    {
        "id": "q",
        "shortLabel": "Q",
        "name": "獣牙突撃陣形戦法 (Lv10公式倍率)",
        "kind": "burst",
        "duration": 0.92,
        "cooldown": 20,
        "cdGroup": "burst",
        "usesBurstEnergy": true,
        "buffs": [
          {
            "id": "gorou-a1-def",
            "label": "ゴローA1: チーム防御力+25%",
            "target": "party",
            "startOffset": 0.4,
            "duration": 12,
            "stats": { "defPct": 25 },
          },
        ],
        "hits": [
          {
            "offset": 0.85,
            "label": "獣牙突撃陣形戦法",
            "category": "burst",
            "element": "geo",
            "scaleStat": "def",
            "multiplier": 1.7679,
            "gauge": 2,
            "icdGroup": "none"
          }
        ]
      },
    {
        "id": "n3c",
        "shortLabel": "N3C",
        "name": "通常連撃 + 重撃",
        "kind": "normal",
        "duration": 2.2,
        "hits": [
          {
            "offset": 0.3,
            "label": "通常連撃",
            "category": "normal",
            "element": "physical",
            "scaleStat": "atk",
            "multiplier": 0.7463,
            "gauge": 1,
            "icdGroup": "gorou-n",
            "hits": 4,
            "hitInterval": 0.42
          }
        ]
      },
  ],
};
