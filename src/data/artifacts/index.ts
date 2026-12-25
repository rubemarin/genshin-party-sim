import type { ArtifactSetDef } from "../../types/sim";
import { hp_2_2 } from "./hp_2_2";
import { marechausseehunter } from "./marechausseehunter";
import { tenacityofthemillelith } from "./tenacityofthemillelith";
import { wandererstroupe } from "./wandererstroupe";
import { celestialgift } from "./celestialgift";
import { nightoftheskysunveiling } from "./nightoftheskysunveiling";
import { disenchantmentindeepshadow } from "./disenchantmentindeepshadow";
import { archaicpetra } from "./archaicpetra";
import { atk_2_2 } from "./atk_2_2";
import { noblesseoblige } from "./noblesseoblige";
import { aubadeofmorningstarandmoon } from "./aubadeofmorningstarandmoon";
import { silkenmoonsserenade } from "./silkenmoonsserenade";
import { flowerofparadiselost } from "./flowerofparadiselost";
import { relicofhistory } from "./relicofhistory";
import { nighttimewhispersintheechoingwoods } from "./nighttimewhispersintheechoingwoods";
import { blizzardstrayer } from "./blizzardstrayer";
import { finaleofthedeepgalleries } from "./finaleofthedeepgalleries";
import { deepwoodmemories } from "./deepwoodmemories";
import { scrolloftheheroofcindercity } from "./scrolloftheheroofcindercity";
import { heartofthefurnace } from "./heartofthefurnace";
import { em_2_2 } from "./em_2_2";
import { crimsonwitchofflames } from "./crimsonwitchofflames";
import { desertpavilionchronicle } from "./desertpavilionchronicle";
import { scarletproof } from "./scarletproof";
import { emblemofseveredfate } from "./emblemofseveredfate";
import { viridescentvenerer } from "./viridescentvenerer";
import { fragmentofharmonicwhimsy } from "./fragmentofharmonicwhimsy";
import { shimenawasreminiscence } from "./shimenawasreminiscence";
import { unfinishedreverie } from "./unfinishedreverie";
import { longnightsoath } from "./longnightsoath";
import { thunderingfury } from "./thunderingfury";
import { adaycarvedfromrisingwinds } from "./adaycarvedfromrisingwinds";
import { goldentroupe } from "./goldentroupe";
import { obsidiancodex } from "./obsidiancodex";
import { yaoten_hosei } from "./yaoten_hosei";
import { gildeddreams } from "./gildeddreams";
import { huskofopulentdreams } from "./huskofopulentdreams";
import { vermillionhereafter } from "./vermillionhereafter";
import { songofdayspast } from "./songofdayspast";
import { oceanhuedclam } from "./oceanhuedclam";
import { gladiatorsfinale } from "./gladiatorsfinale";
import { nymphsdream } from "./nymphsdream";
import { heartofdepth } from "./heartofdepth";
import { echoesofanoffering } from "./echoesofanoffering";
import { vourukashasglow } from "./vourukashasglow";
import { paleflame } from "./paleflame";
import { bloodstainedchivalry } from "./bloodstainedchivalry";
import { retracingbolide } from "./retracingbolide";
import { maidenbeloved } from "./maidenbeloved";
import { lavawalker } from "./lavawalker";
import { thundersoother } from "./thundersoother";

export const ARTIFACT_SETS: ArtifactSetDef[] = [
  yaoten_hosei,
  hp_2_2,
  marechausseehunter,
  tenacityofthemillelith,
  wandererstroupe,
  celestialgift,
  nightoftheskysunveiling,
  disenchantmentindeepshadow,
  archaicpetra,
  atk_2_2,
  noblesseoblige,
  aubadeofmorningstarandmoon,
  silkenmoonsserenade,
  flowerofparadiselost,
  relicofhistory,
  nighttimewhispersintheechoingwoods,
  blizzardstrayer,
  finaleofthedeepgalleries,
  deepwoodmemories,
  scrolloftheheroofcindercity,
  heartofthefurnace,
  em_2_2,
  crimsonwitchofflames,
  desertpavilionchronicle,
  scarletproof,
  emblemofseveredfate,
  viridescentvenerer,
  fragmentofharmonicwhimsy,
  shimenawasreminiscence,
  unfinishedreverie,
  longnightsoath,
  thunderingfury,
  adaycarvedfromrisingwinds,
  goldentroupe,
  obsidiancodex,
  gildeddreams,
  huskofopulentdreams,
  vermillionhereafter,
  songofdayspast,
  oceanhuedclam,
  gladiatorsfinale,
  nymphsdream,
  heartofdepth,
  echoesofanoffering,
  vourukashasglow,
  paleflame,
  bloodstainedchivalry,
  retracingbolide,
  maidenbeloved,
  lavawalker,
  thundersoother,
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
