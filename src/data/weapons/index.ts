import type { WeaponDef } from "../../types/sim";
import { BOWS } from "./bow";
import { CATALYSTS } from "./catalyst";
import { CLAYMORES } from "./claymore";
import { POLEARMS } from "./polearm";
import { SWORDS } from "./sword";

/**
 * 武器の実装バージョン順（数値が大きいほど新しい）
 * ★5 ＞ ★4 ＞ ★3 の区切り内で新しい順に並べるために使用
 */
const WEAPON_RELEASE_ORDER: Record<string, number> = {
  // === 片手剣 ★5 ===
  beyondthechrysalis: 710,
  whitelakefrostfeather: 702,
  exaiphanesblade: 700,
  lightbearingmoonshard: 630,
  athameartis: 620,
  azurelight: 570,
  peakpatrolsong: 510,
  absolution: 470,
  splendoroftranquilwaters: 420,
  keyofkhajnisut: 310,
  mistsplitterreforged: 200,
  skywardblade: 100,
  // === 片手剣 ★4 ===
  emberwell: 710,
  newbough: 700,
  thedockhandsassistant: 410,
  finaleofthedeep: 402,
  wolffang: 401,
  sapwoodblade: 300,
  favoniussword: 102,
  lionsroar: 101,
  // === 片手剣 ★3 ===
  harbingerofdawn: 100,

  // === 両手剣 ★5 ===
  vernaltide: 730,
  ateaspoonoftranscendence: 700,
  gestofthemightywolf: 650,
  athousandblazingsuns: 530,
  fangofthemountainking: 500,
  verdict: 430,
  // === 両手剣 ★4 ===
  fruitfulhook: 510,
  tidalshadow: 400,
  mailedflower: 350,
  serpentspine: 100,

  // === 長柄武器 ★5 ===
  disasterandremorse: 700,
  bloodsoakedruins: 600,
  fracturedhalo: 580,
  symphonistofscents: 560,
  lumidouceelegy: 480,
  crimsonmoonssemblance: 460,
  staffofthescarletsands: 310,
  engulfinglightning: 210,
  staffofhoma: 130,
  primordialjadewingedspear: 100,
  // === 長柄武器 ★4 ===
  prospectorsshovel: 600,
  tamayurateinoohanashi: 540,
  balladofthefjords: 400,
  thecatch: 210,
  deathmatch: 102,
  favoniuslance: 101,

  // === 法器 ★5 ===
  starsealededict: 720,
  hymnofthemaelstrom: 710,
  angelosheptades: 650,
  nocturnescurtaincall: 630,
  reliquaryoftruth: 610,
  nightweaverslookingglass: 600,
  vividnotions: 550,
  sunnymorningsleepin: 540,
  starcallerswatch: 530,
  surfsup: 500,
  cranesechoingcall: 440,
  cashflowsupervision: 412,
  tomeoftheeternalflow: 411,
  tulaytullahsremembrance: 330,
  athousandfloatingdreams: 320,
  kagurasverity: 250,
  lostprayertothesacredwinds: 100,
  // === 法器 ★4 ===
  wintersheavyheart: 720,
  clashofkings: 702,
  echoesoftheheart: 701,
  etherlightspindlelute: 602,
  blackmarrowlantern: 601,
  sacrificialjade: 402,
  flowingpurity: 401,
  wanderingevenstar: 310,
  oathsworneye: 250,
  thewidsith: 104,
  sacrificialfragments: 103,
  prototypeamber: 102,
  favoniuscodex: 101,
  // === 法器 ★3 ===
  thrillingtalesofdragonslayers: 100,

  // === 弓 ★5 ===
  silverdawn: 730,
  goldenfrostboundoath: 650,
  astralvulturescrimsonplumage: 520,
  thefirstgreatmagic: 400,
  hunterspath: 300,
  thunderingpulse: 200,
  amosbow: 100,
  // === 弓 ★4 ===
  breezebornerefrain: 710,
  jadevista: 630,
  rainbowserpentsrainbow: 620,
  flowerwreathedfeathers: 520,
  chainbreaker: 500,
  scionoftheblazingsun: 400,
  sacrificialbow: 102,
  favoniuswarbow: 101,
  // === 弓 ★3 ===
  slingshot: 100,
};

function sortWeapons(list: WeaponDef[]): WeaponDef[] {
  return [...list].sort((a, b) => {
    if (b.rarity !== a.rarity) return b.rarity - a.rarity;
    const oa = WEAPON_RELEASE_ORDER[a.id.replace(/_/g, "")] ?? 0;
    const ob = WEAPON_RELEASE_ORDER[b.id.replace(/_/g, "")] ?? 0;
    if (ob !== oa) return ob - oa;
    return a.name.localeCompare(b.name, "ja");
  });
}

export const WEAPONS: WeaponDef[] = [
  ...sortWeapons(SWORDS),
  ...sortWeapons(CLAYMORES),
  ...sortWeapons(POLEARMS),
  ...sortWeapons(CATALYSTS),
  ...sortWeapons(BOWS),
];

export const WEAPON_MAP = new Map<string, WeaponDef>(
  WEAPONS.map((w) => [w.id, w]),
);

const WEAPON_FLAT_MAP = new Map<string, WeaponDef>(
  WEAPONS.map((w) => [w.id.replace(/_/g, ""), w]),
);

export function getWeaponById(id: string): WeaponDef {
  const normalizedId = id === "silverafternoon" ? "silverdawn" : id;
  return (
    WEAPON_MAP.get(normalizedId) ??
    WEAPON_FLAT_MAP.get(normalizedId.replace(/_/g, "")) ??
    WEAPONS[0]
  );
}
