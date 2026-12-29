import type { PartySlotConfig } from "../types/sim";
import { getCharacterById } from "./characters";

/**
 * 全キャラクターの実装日 (JST: YYYY-MM-DD)
 * PT登録日は「PT内4人のうち最も実装日が新しい（一番若い）キャラの実装日」として算出する
 */
export const CHARACTER_RELEASE_DATES: Record<string, string> = {
  "pingmo_v3": "2027-01-27", // 萍末(v3)
  "qingping_v3": "2027-01-27", // 青枰(v3)
  "hutao_v3": "2027-01-27", // 胡桃(v3)
  "keqing_v3": "2027-01-27", // 刻晴(v3)
  "ganyu_v3": "2027-01-27", // 甘雨(v3)
  "xiao_v3": "2027-01-27", // 魈(v3)
  "shenhe_v3": "2027-01-27", // 申鶴(v3)
  "zhongli_v3": "2027-01-27", // 鍾離(v3)
  "pingmo": "2027-01-27", // 萍末(v2)
  "qingping": "2027-01-27", // 青枰(v2)
  "hutao_new": "2027-01-27", // 胡桃(v2)
  "keqing_new": "2027-01-27", // 刻晴(v2)
  "ganyu_new": "2027-01-27", // 甘雨(v2)
  "xiao_new": "2027-01-27", // 魈(v2)
  "shenhe_new": "2027-01-27", // 申鶴(v2)
  "yelan_new": "2027-01-27", // 夜蘭(v2)
  "yanfei_new": "2027-01-27", // 煙緋(v2)
  "zhongli_new": "2027-01-27", // 鍾離(v2)
  "chongyun_new": "2027-01-27", // 重雲(v2)
  "xianyun_new": "2027-01-27", // 閑雲(v2)
  "anastasia": "2026-12-16", // アナスターシャ
  "danika": "2026-12-16", // ダニカ
  "mitya": "2026-11-04", // ミティヤ
  "valeriy": "2026-11-04", // バレリー
  "vesna": "2026-09-23", // ヴェスナ
  "vodyanitsa": "2026-09-23", // ヴォジャニーツァ
  "aethercryo": "2026-08-12", // 氷主人公(空)
  "luminecryo": "2026-08-12", // 氷主人公(蛍)
  "alyosha": "2026-08-12", // アリョーシャ
  "odette": "2026-08-12", // オデット
  "sandrone": "2026-07-01", // サンドローネ
  "lohen": "2026-06-09", // ローエン
  "nicole": "2026-05-20", // ニコ
  "prune": "2026-05-20", // プルーネ
  "linnea": "2026-04-08", // リンネア
  "varka": "2026-02-25", // ファルカ
  "illuga": "2026-02-03", // イルーガ
  "zibai": "2026-02-03", // 茲白
  "columbina": "2026-01-14", // コロンビーナ
  "durin": "2025-12-03", // ドゥリン
  "jahoda": "2025-12-03", // ヤフォダ
  "nefer": "2025-10-22", // ネフェル
  "flins": "2025-09-30", // フリンズ
  "aino": "2025-09-10", // アイノ
  "lauma": "2025-09-10", // ラウマ
  "ineffa": "2025-07-30", // イネファ
  "dahlia": "2025-06-18", // ダリア
  "skirk": "2025-06-18", // スカーク
  "escoffier": "2025-05-07", // エスコフィエ
  "ifa": "2025-05-07", // イファ
  "iansan": "2025-03-26", // イアンサ
  "varesa": "2025-03-26", // ヴァレサ
  "mizuki": "2025-02-12", // 夢見月瑞希
  "lanyan": "2025-01-21", // 藍硯
  "aetherpyro": "2025-01-01", // 炎主人公(空)
  "luminepyro": "2025-01-01", // 炎主人公(蛍)
  "citlali": "2025-01-01", // シトラリ
  "mavuika": "2025-01-01", // マーヴィカ
  "chasca": "2024-11-20", // チャスカ
  "ororon": "2024-11-20", // オロルン
  "xilonen": "2024-10-09", // シロネン
  "kinich": "2024-09-17", // キィニチ
  "kachina": "2024-08-28", // カチーナ
  "mualani": "2024-08-28", // ムアラニ
  "emilie": "2024-08-06", // エミリエ
  "sigewinne": "2024-06-26", // シグウィン
  "clorinde": "2024-06-05", // クロリンデ
  "sethos": "2024-06-05", // セトス
  "arlecchino": "2024-04-24", // アルレッキーノ
  "chiori": "2024-03-13", // 千織
  "gaming": "2024-01-31", // 嘉明
  "xianyun": "2024-01-31", // 閑雲
  "chevreuse": "2024-01-09", // シュヴルーズ
  "navia": "2023-12-20", // ナヴィア
  "charlotte": "2023-11-08", // シャルロット
  "furina": "2023-11-08", // フリーナ
  "wriothesley": "2023-10-17", // リオセスリ
  "neuvillette": "2023-09-27", // ヌヴィレット
  "freminet": "2023-09-05", // フレミネ
  "aetherhydro": "2023-08-16", // 水主人公(空)
  "luminehydro": "2023-08-16", // 水主人公(蛍)
  "lynette": "2023-08-16", // リネット
  "lyney": "2023-08-16", // リネ
  "kirara": "2023-05-24", // 綺良々
  "baizhu": "2023-05-02", // 白朮
  "kaveh": "2023-05-02", // カーヴェ
  "mika": "2023-03-21", // ミカ
  "dehya": "2023-03-01", // ディシア
  "alhaitham": "2023-01-18", // アルハイゼン
  "yaoyao": "2023-01-18", // ヨォーヨ
  "faruzan": "2022-12-07", // ファルザン
  "wanderer": "2022-12-07", // 放浪者
  "layla": "2022-11-18", // レイラ
  "nahida": "2022-11-02", // ナヒーダ
  "nilou": "2022-10-14", // ニィロウ
  "candace": "2022-09-28", // キャンディス
  "cyno": "2022-09-28", // セノ
  "dori": "2022-09-09", // ドリー
  "aetherdendro": "2022-08-24", // 草主人公(空)
  "luminedendro": "2022-08-24", // 草主人公(蛍)
  "collei": "2022-08-24", // コレイ
  "tighnari": "2022-08-24", // ティナリ
  "shikanoinheizou": "2022-07-13", // 鹿野院平蔵
  "kukishinobu": "2022-06-21", // 久岐忍
  "yelan": "2022-06-01", // 夜蘭
  "kamisatoayato": "2022-03-30", // 神里綾人
  "yaemiko": "2022-02-16", // 八重神子
  "shenhe": "2022-01-05", // 申鶴
  "yunjin": "2022-01-05", // 雲菫
  "aratakiitto": "2021-12-14", // 荒瀧一斗
  "gorou": "2021-12-14", // ゴロー
  "thoma": "2021-11-02", // トーマ
  "kokomi": "2021-09-21", // 珊瑚宮心海
  "aloy": "2021-09-01", // アーロイ
  "kujousara": "2021-09-01", // 九条裟羅
  "raiden": "2021-09-01", // 雷電将軍
  "sayu": "2021-08-10", // 早柚
  "yoimiya": "2021-08-10", // 宵宮
  "aetherelectro": "2021-07-21", // 雷主人公(空)
  "lumineelectro": "2021-07-21", // 雷主人公(蛍)
  "ayaka": "2021-07-21", // 神里綾華
  "kazuha": "2021-06-29", // 楓原万葉
  "eula": "2021-05-18", // エウルア
  "yanfei": "2021-04-28", // 煙緋
  "rosaria": "2021-04-06", // ロサリア
  "hutao": "2021-03-02", // 胡桃
  "xiao": "2021-02-03", // 魈
  "ganyu": "2021-01-12", // 甘雨
  "albedo": "2020-12-23", // アルベド
  "xinyan": "2020-12-02", // 辛炎
  "zhongli": "2020-12-02", // 鍾離
  "diona": "2020-11-11", // ディオナ
  "tartaglia": "2020-11-11", // タルタリヤ
  "klee": "2020-10-20", // クレー
  "aetheranemo": "2020-09-28", // 風主人公(空)
  "lumineanemo": "2020-09-28", // 風主人公(蛍)
  "aethergeo": "2020-09-28", // 岩主人公(空)
  "luminegeo": "2020-09-28", // 岩主人公(蛍)
  "amber": "2020-09-28", // アンバー
  "barbara": "2020-09-28", // バーバラ
  "beidou": "2020-09-28", // 北斗
  "bennett": "2020-09-28", // ベネット
  "chongyun": "2020-09-28", // 重雲
  "diluc": "2020-09-28", // ディルック
  "fischl": "2020-09-28", // フィッシュル
  "jean": "2020-09-28", // ジン
  "kaeya": "2020-09-28", // ガイア
  "keqing": "2020-09-28", // 刻晴
  "lisa": "2020-09-28", // リサ
  "mona": "2020-09-28", // モナ
  "ningguang": "2020-09-28", // 凝光
  "noelle": "2020-09-28", // ノエル
  "qiqi": "2020-09-28", // 七七
  "razor": "2020-09-28", // レザー
  "sucrose": "2020-09-28", // スクロース
  "venti": "2020-09-28", // ウェンティ
  "xiangling": "2020-09-28", // 香菱
  "xingqiu": "2020-09-28", // 行秋
};

export interface TeamReleaseInfo {
  date: string;
  youngestCharId: string;
  youngestCharName: string;
  sortedDatesDesc: string[];
}

export function getCharacterReleaseDate(charId: string): string {
  return CHARACTER_RELEASE_DATES[charId] ?? "2020-09-28";
}

export function getTeamReleaseInfo(slots: PartySlotConfig[]): TeamReleaseInfo {
  let bestDate = "2020-09-28";
  let bestCharId = slots[0]?.charId ?? "";
  const dates: string[] = [];
  for (const s of slots) {
    const d = getCharacterReleaseDate(s.charId);
    dates.push(d);
    if (d > bestDate) {
      bestDate = d;
      bestCharId = s.charId;
    }
  }
  dates.sort((a, b) => b.localeCompare(a));
  return {
    date: bestDate,
    youngestCharId: bestCharId,
    youngestCharName: bestCharId ? getCharacterById(bestCharId).name : "",
    sortedDatesDesc: dates,
  };
}

export function compareTeamsByYoungest(
  aSlots: PartySlotConfig[],
  bSlots: PartySlotConfig[],
  order: "youngest" | "oldest" = "youngest",
): number {
  const infoA = getTeamReleaseInfo(aSlots);
  const infoB = getTeamReleaseInfo(bSlots);
  const dir = order === "youngest" ? 1 : -1;
  for (let i = 0; i < Math.max(infoA.sortedDatesDesc.length, infoB.sortedDatesDesc.length); i++) {
    const da = infoA.sortedDatesDesc[i] ?? "0000-00-00";
    const db = infoB.sortedDatesDesc[i] ?? "0000-00-00";
    const cmp = db.localeCompare(da);
    if (cmp !== 0) return cmp * dir;
  }
  // 同構成の実装日タイブレーカー: メインアタッカー(1番枠)の実装日
  const leadA = getCharacterReleaseDate(aSlots[0]?.charId ?? "");
  const leadB = getCharacterReleaseDate(bSlots[0]?.charId ?? "");
  return leadB.localeCompare(leadA) * dir;
}
