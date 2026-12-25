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
  // === 2セット×2セット（最上部） ===
  atk_2_2,
  hp_2_2,
  em_2_2,

  // === ★5聖遺物（新しい順：v7.3.51 → v1.0） ===
  yaoten_hosei, // 遥天奉翠華引
  relicofhistory, // 歴史の遺物（創始の遺物）
  heartofthefurnace, // 炉炎溶錬の心
  scarletproof, // 紅血の証
  disenchantmentindeepshadow, // 影に沈む幻
  celestialgift, // 天からの贈り物
  adaycarvedfromrisingwinds, // 風立ちの日
  aubadeofmorningstarandmoon, // 暁の星と月の歌
  silkenmoonsserenade, // 月を紡ぐ夜の歌
  nightoftheskysunveiling, // 天穹の顕現せし夜
  finaleofthedeepgalleries, // 深廊の終曲
  longnightsoath, // 長き夜の誓い
  obsidiancodex, // 黒曜の秘典
  scrolloftheheroofcindercity, // 灰燼の都に立つ英雄の絵巻
  unfinishedreverie, // 遂げられなかった想い
  fragmentofharmonicwhimsy, // 諧律奇想の断章
  nighttimewhispersintheechoingwoods, // 残響の森で囁かれる夜話
  songofdayspast, // 在りし日の歌
  goldentroupe, // 黄金の劇団
  marechausseehunter, // ファントムハンター
  vourukashasglow, // 花海甘露の光
  nymphsdream, // 水仙の夢
  flowerofparadiselost, // 楽園の絶花
  desertpavilionchronicle, // 砂上の楼閣の史話
  gildeddreams, // 金メッキの夢
  deepwoodmemories, // 深林の記憶
  echoesofanoffering, // 来歆の余響
  vermillionhereafter, // 辰砂往生録
  oceanhuedclam, // 海染硨磲
  huskofopulentdreams, // 華館夢醒形骸記
  emblemofseveredfate, // 絶縁の旗印
  shimenawasreminiscence, // 追憶のしめ縄
  paleflame, // 蒼白の炎
  tenacityofthemillelith, // 千岩牢固
  blizzardstrayer, // 氷風を彷徨う勇士
  heartofdepth, // 沈淪の心
  retracingbolide, // 逆飛びの流星
  archaicpetra, // 悠久の磐岩
  bloodstainedchivalry, // 血染めの騎士道
  noblesseoblige, // 旧貴族のしつけ
  crimsonwitchofflames, // 燃え盛る炎の魔女
  lavawalker, // 烈火を渡る賢者
  thunderingfury, // 雷のような怒り
  thundersoother, // 雷を鎮める尊者
  viridescentvenerer, // 翠緑の影
  maidenbeloved, // 愛される少女
  wandererstroupe, // 大地を流浪する楽団
  gladiatorsfinale, // 剣闘士のフィナーレ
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
