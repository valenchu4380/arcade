"use client";

import type { Score } from "@/lib/types";

interface ScoreTableProps {
  scores: Score[];
  userName: string | null;
  gameTitle: string;
}

export default function ScoreTable({
  scores,
  userName,
  gameTitle,
}: ScoreTableProps) {
  const userScore = userName
    ? scores.find((s) => s.name === userName)
    : null;

  return (
    <div className="hall-table">
      <div className="th">
        <div>RANGO</div>
        <div>JUGADOR</div>
        <div>PUNTUACIÓN</div>
        <div>FECHA</div>
      </div>
      {scores.map((r, i) => (
        <div
          key={r.name + i}
          className={
            "tr" +
            (i === 0 ? " top1" : i === 1 ? " top2" : i === 2 ? " top3" : "") +
            (userName && r.name === userName ? " you" : "")
          }
          style={{ animationDelay: `${i * 50}ms` }}
        >
          <div className="rk">#{String(r.rank).padStart(2, "0")}</div>
          <div className="pl">{r.name}</div>
          <div className="sc">{r.score.toLocaleString("es-ES")}</div>
          <div className="dt">{r.date}</div>
        </div>
      ))}
      {userName && !userScore && (
        <>
          <div className="tr you-label">
            ▸ TU MEJOR MARCA EN {gameTitle}
          </div>
          <div
            className="tr you"
            style={{ animationDelay: `${scores.length * 50 + 50}ms` }}
          >
            <div className="rk" style={{ color: "var(--yellow)" }}>
              #—
            </div>
            <div className="pl" style={{ color: "var(--yellow)" }}>
              {userName}
            </div>
            <div className="sc" style={{ color: "var(--yellow)" }}>
              —
            </div>
            <div className="dt">—</div>
          </div>
        </>
      )}
    </div>
  );
}
