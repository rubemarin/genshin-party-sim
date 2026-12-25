import type { ArtifactSetDef } from "../../types/sim";

export const echoesofanoffering: ArtifactSetDef = {
  id: "echoesofanoffering",
  name: "来歆の余響",
  enName: "Echoes of an Offering",
  icon: "assets/artifacts/echoesofanoffering.webp",
  twoPiece: {
    atkPct: 18,
  },
  onHit: (ctx) => {
    if (ctx.hit.category !== "normal") return;
    // 期待値発動率 50.2% × 攻撃力70% = 35.14% ATK 実数ダメ加算
    return {
      bonusStats: {
        flatDmg: {
          normal: ctx.stats.atk * 0.3514,
        },
      },
    };
  },
  description:
    "2セット: 攻撃力+18% / 4セット: 通常攻撃命中時、期待値50.2%で攻撃力70%分の実数ダメージを加算（期待値+35.14%ATK）。",
};
