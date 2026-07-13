"use client";

import type { Score } from "@/lib/types";

export default function Podium({ scores }: { scores: Score[] }) {
  if (scores.length < 3) return null;

  return (
    <div className="podium">
      <div className="podium-slot silver">
        <div className="rank-num">02</div>
        <div className="name">{scores[1].name}</div>
        <div className="score">{scores[1].score.toLocaleString("es-ES")}</div>
        <div className="date">{scores[1].date}</div>
      </div>
      <div className="podium-slot gold">
        <div
          className="pixel"
          style={{
            fontSize: 9,
            color: "var(--gold)",
            letterSpacing: "0.18em",
          }}
        >
          CAMPEÓN
        </div>
        <div style={{ fontSize: 36, marginTop: 4 }} className="rank-num">
          01
        </div>
        <div className="name">{scores[0].name}</div>
        <div style={{ fontSize: 20 }} className="score">
          {scores[0].score.toLocaleString("es-ES")}
        </div>
        <div className="date">{scores[0].date}</div>
      </div>
      <div className="podium-slot bronze">
        <div className="rank-num">03</div>
        <div className="name">{scores[2].name}</div>
        <div className="score">{scores[2].score.toLocaleString("es-ES")}</div>
        <div className="date">{scores[2].date}</div>
      </div>
    </div>
  );
}
