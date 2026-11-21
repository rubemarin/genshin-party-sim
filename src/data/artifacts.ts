import type { ArtifactSetDef } from "../types/sim";

export const ARTIFACT_SETS: ArtifactSetDef[] = [
  {
    "id": "hp_2_2",
    "name": "HP2セット×2",
    "enName": "hp_2_2",
    "icon": "assets/artifacts/hp_2_2.webp",
    "twoPiece": {
      "hpPct": 40
    },
    "description": "HP+20% × 2（計+40%）。"
  },
  {
    "id": "marechausseehunter",
    "name": "ファントムハンター",
    "enName": "Marechaussee Hunter",
    "icon": "assets/artifacts/marechausseehunter.webp",
    "twoPiece": {
      "dmgBonus": {
        "normal": 15,
        "charged": 15
      }
    },
    "fourPiece": {
      "cr": 36
    },
    "description": "2セット: 通常・重撃+15% / 4セット: HP増減3層で会心率+36%。"
  },
  {
    "id": "tenacityofthemillelith",
    "name": "千岩牢固",
    "enName": "Tenacity of the Millelith",
    "icon": "assets/artifacts/tenacityofthemillelith.webp",
    "twoPiece": {
      "hpPct": 20
    },
    "fourPieceTeamBuff": {
      "label": "千岩牢固4 (チーム攻撃力+20%)",
      "duration": 20,
      "trigger": "skill",
      "stats": {
        "atkPct": 20
      }
    },
    "description": "2セット: HP+20% / 4セット: スキル命中でチーム攻撃力+20%。"
  },
  {
    "id": "wandererstroupe",
    "name": "大地を流浪する楽団",
    "enName": "Wanderer's Troupe",
    "icon": "assets/artifacts/wandererstroupe.webp",
    "twoPiece": {
      "em": 80
    },
    "fourPiece": {
      "dmgBonus": {
        "charged": 35
      }
    },
    "description": "2セット: 熟知+80 / 4セット: 法器・弓キャラの重撃ダメ+35%。"
  },
  {
    "id": "celestialgift",
    "name": "天からの贈り物",
    "enName": "Celestial Gift",
    "icon": "assets/artifacts/celestialgift.png",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPieceTeamBuff": {
      "label": "天からの贈り物4 (チーム元素ダメ+20%)",
      "duration": 20,
      "trigger": "skill",
      "stats": {
        "dmgBonus": {
          "all": 20
        }
      }
    },
    "description": "2セット: 攻撃力+18% / 4セット: スキル発動後20秒間、チーム全員の元素ダメ+20%（魔導2人で+40%）。"
  },
  {
    "id": "nightoftheskysunveiling",
    "name": "天穹の顕現せし夜",
    "enName": "Night of the Sky's Unveiling",
    "icon": "assets/artifacts/nightoftheskysunveiling.png",
    "twoPiece": {
      "em": 80
    },
    "fourPiece": {
      "cr": 30,
      "reactionDmgBonus": {
        "lunarBloom": 20,
        "lunarCharged": 20,
        "lunarCrystallize": 20
      }
    },
    "description": "2セット: 熟知+80 / 4セット: 月兆・満照で会心率+30%、月反応ダメ+20%。"
  },
  {
    "id": "disenchantmentindeepshadow",
    "name": "影に沈む幻",
    "enName": "Disenchantment in Deep Shadow",
    "icon": "assets/artifacts/disenchantmentindeepshadow.webp",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "cr": 16,
      "stellarConductDmgBonus": 40
    },
    "description": "2セット: 攻撃力+18% / 4セット: 星電導の影響下で会心率+16%、星電導ダメージ+40%。"
  },
  {
    "id": "archaicpetra",
    "name": "悠久の磐岩",
    "enName": "Archaic Petra",
    "icon": "assets/artifacts/archaicpetra.png",
    "twoPiece": {
      "dmgBonus": {
        "geo": 15
      }
    },
    "fourPieceTeamBuff": {
      "label": "悠久の磐岩4 (チーム元素ダメ+35%)",
      "duration": 10,
      "trigger": "skill",
      "stats": {
        "dmgBonus": {
          "all": 35
        }
      }
    },
    "description": "2セット: 岩ダメ+15% / 4セット: 結晶欠片獲得で対応元素ダメ+35%(10秒)。"
  },
  {
    "id": "atk_2_2",
    "name": "攻撃2*2",
    "enName": "atk_2_2",
    "icon": "assets/artifacts/atk_2_2.webp",
    "twoPiece": {
      "atkPct": 36
    },
    "description": "攻撃力+18% × 2（計+36%）。"
  },
  {
    "id": "noblesseoblige",
    "name": "旧貴族のしつけ",
    "enName": "Noblesse Oblige",
    "icon": "assets/artifacts/noblesseoblige.webp",
    "twoPiece": {
      "dmgBonus": {
        "burst": 20
      }
    },
    "fourPieceTeamBuff": {
      "label": "旧貴族4 (チーム攻撃力+20%)",
      "duration": 12,
      "trigger": "burst",
      "stats": {
        "atkPct": 20
      }
    },
    "description": "2セット: 爆発ダメ+20% / 4セット: 爆発後12秒間、チーム攻撃力+20%。"
  },
  {
    "id": "aubadeofmorningstarandmoon",
    "name": "暁の星と月の歌",
    "enName": "Aubade of Morningstar and Moon",
    "icon": "assets/artifacts/aubadeofmorningstarandmoon.png",
    "twoPiece": {
      "em": 80
    },
    "fourPiece": {
      "reactionDmgBonus": {
        "lunarBloom": 60,
        "lunarCharged": 60,
        "lunarCrystallize": 60
      }
    },
    "description": "2セット: 熟知+80 / 4セット: 待機中、月反応ダメージ+60%。"
  },
  {
    "id": "silkenmoonsserenade",
    "name": "月を紡ぐ夜の歌",
    "enName": "Silken Moon's Serenade",
    "icon": "assets/artifacts/silkenmoonsserenade.png",
    "twoPiece": {
      "er": 20
    },
    "fourPieceTeamBuff": {
      "label": "月を紡ぐ夜の歌4 (チーム熟知+120 & 月反応+10%)",
      "duration": 20,
      "trigger": "skill",
      "stats": {
        "em": 120,
        "reactionDmgBonus": {
          "lunarBloom": 10,
          "lunarCharged": 10,
          "lunarCrystallize": 10
        }
      }
    },
    "description": "2セット: チャージ+20% / 4セット: チーム熟知+120、月反応ダメ+10%。"
  },
  {
    "id": "flowerofparadiselost",
    "name": "楽園の絶花",
    "enName": "Flower of Paradise Lost",
    "icon": "assets/artifacts/flowerofparadiselost.png",
    "twoPiece": {
      "em": 80
    },
    "fourPiece": {
      "reactionDmgBonus": {
        "bloom": 80,
        "hyperbloom": 80,
        "burgeon": 80
      }
    },
    "description": "2セット: 熟知+80 / 4セット: 開花・超開花・烈開花ダメージ最大+80%。"
  },
  {
    "id": "relicofhistory",
    "name": "歴史の遺物",
    "enName": "Relic of History",
    "icon": "assets/artifacts/relicofhistory.webp",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "cr": 40
    },
    "description": "2セット: 攻撃力+18% / 4セット: 星火所持時、氷元素ダメ会心率+20%、星反応ダメージなら追加で+20%(計+40%)。"
  },
  {
    "id": "nighttimewhispersintheechoingwoods",
    "name": "残響の森で囁かれる夜話",
    "enName": "Nighttime Whispers in the Echoing Woods",
    "icon": "assets/artifacts/nighttimewhispersintheechoingwoods.png",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "dmgBonus": {
        "geo": 50
      }
    },
    "description": "2セット: 攻撃力+18% / 4セット: スキル後・結晶シールド下で岩ダメ+50%。"
  },
  {
    "id": "blizzardstrayer",
    "name": "氷風を彷徨う勇士",
    "enName": "Blizzard Strayer",
    "icon": "assets/artifacts/blizzardstrayer.webp",
    "twoPiece": {
      "dmgBonus": {
        "cryo": 15
      }
    },
    "fourPiece": {
      "cr": 20
    },
    "description": "2セット: 氷ダメ+15% / 4セット: 氷付着敵への会心率+20%（凍結時さらに+20%）。"
  },
  {
    "id": "finaleofthedeepgalleries",
    "name": "深廊の終曲",
    "enName": "Finale of the Deep Galleries",
    "icon": "assets/artifacts/finaleofthedeepgalleries.png",
    "twoPiece": {
      "dmgBonus": {
        "cryo": 15
      }
    },
    "fourPiece": {
      "dmgBonus": {
        "normal": 60,
        "burst": 60
      }
    },
    "description": "2セット: 氷ダメ+15% / 4セット: エネルギー0時、通常・爆発ダメ+60%。"
  },
  {
    "id": "deepwoodmemories",
    "name": "深林の記憶",
    "enName": "Deepwood Memories",
    "icon": "assets/artifacts/deepwoodmemories.webp",
    "twoPiece": {
      "dmgBonus": {
        "dendro": 15
      }
    },
    "fourPieceTeamBuff": {
      "label": "深林4 (草耐性-30%)",
      "duration": 20,
      "trigger": "skill",
      "stats": {
        "resShred": {
          "dendro": 30
        }
      }
    },
    "description": "2セット: 草ダメ+15% / 4セット: スキル・爆発命中で敵の草耐性-30%(8秒)。"
  },
  {
    "id": "scrolloftheheroofcindercity",
    "name": "灰燼の都に立つ英雄の絵巻",
    "enName": "Scroll of the Hero of Cinder City",
    "icon": "assets/artifacts/scrolloftheheroofcindercity.png",
    "twoPiece": {},
    "fourPieceTeamBuff": {
      "label": "絵巻4 (チーム関連元素ダメ+40%)",
      "duration": 20,
      "trigger": "skill",
      "stats": {
        "dmgBonus": {
          "all": 40
        }
      }
    },
    "description": "2セット: 夜魂バースト時エネルギー+6 / 4セット: 反応後チーム全員の関連元素ダメ+40%(20秒)。"
  },
  {
    "id": "heartofthefurnace",
    "name": "炉炎溶錬の心",
    "enName": "Heart of the Furnace",
    "icon": "assets/artifacts/heartofthefurnace.webp",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "atkPct": 12,
      "stellarDmgBonus": 50
    },
    "fourPieceTeamBuff": {
      "label": "炉炎溶錬の心4 (チーム星反応ダメ+50%)",
      "duration": 12,
      "trigger": "stellar",
      "stats": {
        "stellarDmgBonus": 50
      }
    },
    "description": "2セット: 攻撃力+18% / 4セット: 星反応後、攻撃力+12%・チームの星反応ダメ+50%。"
  },
  {
    "id": "em_2_2",
    "name": "熟知2*2",
    "enName": "em_2_2",
    "icon": "assets/artifacts/em_2_2.webp",
    "twoPiece": {
      "em": 160
    },
    "description": "元素熟知+80 × 2（計+160）。"
  },
  {
    "id": "crimsonwitchofflames",
    "name": "燃え盛る炎の魔女",
    "enName": "Crimson Witch of Flames",
    "icon": "assets/artifacts/crimsonwitchofflames.png",
    "twoPiece": {
      "dmgBonus": {
        "pyro": 15
      }
    },
    "fourPiece": {
      "dmgBonus": {
        "pyro": 15
      },
      "reactionDmgBonus": {
        "vaporize": 15,
        "melt": 15,
        "overload": 40
      }
    },
    "description": "2セット: 炎ダメ+15% / 4セット: 蒸発・溶解+15%、スキル発動で炎ダメ追加アップ。"
  },
  {
    "id": "desertpavilionchronicle",
    "name": "砂上の楼閣の史話",
    "enName": "Desert Pavilion Chronicle",
    "icon": "assets/artifacts/desertpavilionchronicle.webp",
    "twoPiece": {
      "dmgBonus": {
        "anemo": 15
      }
    },
    "fourPiece": {
      "dmgBonus": {
        "normal": 40,
        "charged": 40,
        "plunge": 40
      }
    },
    "description": "2セット: 風ダメ+15% / 4セット: 重撃命中で通常・重撃・落下ダメ+40%。"
  },
  {
    "id": "scarletproof",
    "name": "紅血の証",
    "enName": "Scarlet Proof",
    "icon": "assets/artifacts/scarletproof.webp",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "stellarSwirlDmgBonus": 50,
      "cr": 16
    },
    "description": "2セット: 攻撃力+18% / 4セット: 星拡散ダメージ+50%、会心率+16%。"
  },
  {
    "id": "emblemofseveredfate",
    "name": "絶縁の旗印",
    "enName": "Emblem of Severed Fate",
    "icon": "assets/artifacts/emblemofseveredfate.webp",
    "twoPiece": {
      "er": 20
    },
    "description": "2セット: チャージ効率+20% / 4セット: チャージ効率の25%分、元素爆発ダメアップ（最大75%）。"
  },
  {
    "id": "viridescentvenerer",
    "name": "翠緑の影",
    "enName": "Viridescent Venerer",
    "icon": "assets/artifacts/viridescentvenerer.png",
    "twoPiece": {
      "dmgBonus": {
        "anemo": 15
      }
    },
    "fourPiece": {
      "reactionDmgBonus": {
        "swirl": 60
      }
    },
    "description": "2セット: 風ダメ+15% / 4セット: 拡散ダメ+60%、拡散元素の敵耐性-40%(10秒)。"
  },
  {
    "id": "fragmentofharmonicwhimsy",
    "name": "諧律奇想の断章",
    "enName": "Fragment of Harmonic Whimsy",
    "icon": "assets/artifacts/fragmentofharmonicwhimsy.png",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "dmgBonus": {
        "all": 54
      }
    },
    "description": "2セット: 攻撃力+18% / 4セット: 命の契約増減3層で全ダメ+54%。"
  },
  {
    "id": "shimenawasreminiscence",
    "name": "追憶のしめ縄",
    "enName": "Shimenawa's Reminiscence",
    "icon": "assets/artifacts/shimenawasreminiscence.webp",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "dmgBonus": {
        "normal": 50,
        "charged": 50,
        "plunge": 50
      }
    },
    "description": "2セット: 攻撃力+18% / 4セット: スキル時エネルギー15消費で通常・重撃・落下+50%。"
  },
  {
    "id": "unfinishedreverie",
    "name": "遂げられなかった想い",
    "enName": "Unfinished Reverie",
    "icon": "assets/artifacts/unfinishedreverie.png",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "dmgBonus": {
        "all": 50
      }
    },
    "description": "2セット: 攻撃力+18% / 4セット: 燃焼状態の敵がいると全ダメ+50%。"
  },
  {
    "id": "longnightsoath",
    "name": "長き夜の誓い",
    "enName": "Long Night's Oath",
    "icon": "assets/artifacts/longnightsoath.png",
    "twoPiece": {
      "dmgBonus": {
        "plunge": 25
      }
    },
    "fourPiece": {
      "dmgBonus": {
        "plunge": 75
      }
    },
    "description": "2セット: 落下ダメ+25% / 4セット: 落下・スキル・重撃命中で落下ダメ最大+75%。"
  },
  {
    "id": "thunderingfury",
    "name": "雷のような怒り",
    "enName": "Thundering Fury",
    "icon": "assets/artifacts/thunderingfury.png",
    "twoPiece": {
      "dmgBonus": {
        "electro": 15
      }
    },
    "fourPiece": {
      "reactionDmgBonus": {
        "aggravate": 20,
        "overload": 40,
        "electroCharged": 40,
        "hyperbloom": 40
      }
    },
    "description": "2セット: 雷ダメ+15% / 4セット: 雷関連反応ダメアップ＆スキルCT短縮。"
  },
  {
    "id": "adaycarvedfromrisingwinds",
    "name": "風立ちの日",
    "enName": "A Day Carved From Rising Winds",
    "icon": "assets/artifacts/adaycarvedfromrisingwinds.webp",
    "twoPiece": {
      "atkPct": 18
    },
    "fourPiece": {
      "atkPct": 25,
      "cr": 20
    },
    "description": "2セット: 攻撃力+18% / 4セット: 風立ちの日効果で攻撃力+25%、会心率+20%。"
  },
  {
    "id": "goldentroupe",
    "name": "黄金の劇団",
    "enName": "Golden Troupe",
    "icon": "assets/artifacts/goldentroupe.webp",
    "twoPiece": {
      "dmgBonus": {
        "skill": 20
      }
    },
    "fourPiece": {
      "dmgBonus": {
        "skill": 50
      }
    },
    "description": "2セット: スキルダメ+20% / 4セット: スキルダメ+25%、待機中さらに+25%（計+70%）。"
  },
  {
    "id": "obsidiancodex",
    "name": "黒曜の秘典",
    "enName": "Obsidian Codex",
    "icon": "assets/artifacts/obsidiancodex.png",
    "twoPiece": {
      "dmgBonus": {
        "all": 15
      }
    },
    "fourPiece": {
      "cr": 40
    },
    "description": "2セット: 夜魂の加護中ダメ+15% / 4セット: 夜魂値消費で会心率+40%(6秒)。"
  }
];

export const ARTIFACT_MAP = new Map<string, ArtifactSetDef>(
  ARTIFACT_SETS.map((a) => [a.id, a]),
);

const ARTIFACT_FLAT_MAP = new Map<string, ArtifactSetDef>(
  ARTIFACT_SETS.map((a) => [a.id.replace(/_/g, ""), a]),
);

export function getArtifactById(id: string): ArtifactSetDef {
  return (
    ARTIFACT_MAP.get(id) ??
    ARTIFACT_FLAT_MAP.get(id.replace(/_/g, "")) ??
    ARTIFACT_SETS[0]
  );
}
