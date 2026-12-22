import type { CharacterDef } from "../../types/sim";
import { PYRO_CHARACTERS } from "./pyro";
import { HYDRO_CHARACTERS } from "./hydro";
import { ELECTRO_CHARACTERS } from "./electro";
import { CRYO_CHARACTERS } from "./cryo";
import { ANEMO_CHARACTERS } from "./anemo";
import { GEO_CHARACTERS } from "./geo";
import { DENDRO_CHARACTERS } from "./dendro";

const ALL_BY_ELEMENT: CharacterDef[] = [
  ...PYRO_CHARACTERS,
  ...HYDRO_CHARACTERS,
  ...ELECTRO_CHARACTERS,
  ...CRYO_CHARACTERS,
  ...ANEMO_CHARACTERS,
  ...GEO_CHARACTERS,
  ...DENDRO_CHARACTERS,
];

/**
 * キャラの実装バージョン順（数値が大きいほど新しい）
 * ★5 ＞ ★4 の区切り内で新しい順に並べるために使用
 */
const CHAR_RELEASE_ORDER: Record<string, number> = {
  // === ★5 (新しい順) ===
  anastasia: 732,
  danika: 731,
  mitya: 720,
  vesna: 712,
  vodyanitsa: 711,
  sandrone: 703,
  odette: 702,
  aethercryo: 701,
  luminecryo: 701,
  lohen: 670,
  nicole: 660,
  linnea: 650,
  varka: 640,
  zibai: 632,
  columbina: 631,
  durin: 620,
  nefer: 610,
  flins: 602,
  lauma: 601,
  ineffa: 580,
  skirk: 570,
  escoffier: 560,
  varesa: 550,
  mizuki: 540,
  citlali: 533,
  mavuika: 532,
  aetherpyro: 531,
  luminepyro: 531,
  chasca: 520,
  xilonen: 510,
  kinich: 502,
  mualani: 501,
  emilie: 480,
  sigewinne: 472,
  clorinde: 471,
  arlecchino: 460,
  chiori: 450,
  xianyun: 440,
  navia: 430,
  furina: 420,
  wriothesley: 412,
  neuvillette: 411,
  lyney: 402,
  aetherhydro: 401,
  luminehydro: 401,
  baizhu: 360,
  dehya: 350,
  alhaitham: 340,
  wanderer: 330,
  nahida: 320,
  nilou: 312,
  cyno: 311,
  tighnari: 302,
  aetherdendro: 301,
  luminedendro: 301,
  yelan: 270,
  kamisatoayato: 260,
  yaemiko: 250,
  shenhe: 240,
  aratakiitto: 230,
  kokomi: 213,
  raiden: 212,
  aloy: 211,
  yoimiya: 203,
  ayaka: 202,
  aetherelectro: 201,
  lumineelectro: 201,
  kazuha: 160,
  eula: 150,
  hutao: 132,
  xiao: 131,
  ganyu: 122,
  albedo: 121,
  zhongli: 112,
  tartaglia: 111,
  klee: 109,
  venti: 108,
  diluc: 107,
  mona: 106,
  keqing: 105,
  qiqi: 104,
  jean: 103,
  aethergeo: 102,
  luminegeo: 102,
  aetheranemo: 101,
  lumineanemo: 101,

  // === ★4 (新しい順) ===
  valeriy: 720,
  alyosha: 700,
  prune: 660,
  illuga: 630,
  jahoda: 620,
  aino: 600,
  dahlia: 570,
  ifa: 560,
  iansan: 550,
  lanyan: 530,
  ororon: 520,
  kachina: 500,
  sethos: 470,
  gaming: 440,
  chevreuse: 430,
  charlotte: 420,
  freminet: 402,
  lynette: 401,
  kirara: 370,
  kaveh: 360,
  mika: 350,
  yaoyao: 340,
  faruzan: 330,
  layla: 320,
  candace: 310,
  dori: 302,
  collei: 301,
  shikanoinheizou: 280,
  kukishinobu: 270,
  yunjin: 240,
  gorou: 230,
  thoma: 220,
  kujousara: 210,
  sayu: 200,
  yanfei: 150,
  rosaria: 140,
  xinyan: 112,
  diona: 111,
  bennett: 110,
  xingqiu: 109,
  xiangling: 108,
  fischl: 107,
  sucrose: 106,
  beidou: 105,
  chongyun: 104,
  ningguang: 103,
  noelle: 102,
  razor: 101,
  barbara: 100,
  kaeya: 99,
  lisa: 98,
  amber: 97,
};

export const CHARACTERS: CharacterDef[] = [...ALL_BY_ELEMENT].sort((a, b) => {
  if (b.rarity !== a.rarity) return b.rarity - a.rarity;
  const oa = CHAR_RELEASE_ORDER[a.id] ?? 0;
  const ob = CHAR_RELEASE_ORDER[b.id] ?? 0;
  if (ob !== oa) return ob - oa;
  return a.name.localeCompare(b.name, "ja");
});

export const CHARACTER_MAP = new Map<string, CharacterDef>(
  CHARACTERS.map((c) => [c.id, c]),
);

export function getCharacterById(id: string): CharacterDef {
  return CHARACTER_MAP.get(id) ?? CHARACTERS[0];
}
