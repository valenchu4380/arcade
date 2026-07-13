"use client";

import { useMemo } from "react";
import Link from "next/link";
import { GAMES } from "@/lib/data";
import { seededScores } from "@/lib/data";
import Leaderboard from "./Leaderboard";

export default function DetailClient({ id }: { id: string }) {
  const game = useMemo(() => GAMES.find((g) => g.id === id), [id]);
  const scores = useMemo(
    () => seededScores(id.length * 17 + 3, 10),
    [id],
  );

  if (!game) {
    return (
      <div
        className="fade-in"
        style={{
          textAlign: "center",
          padding: "80px 20px",
          color: "var(--ink-faint)",
        }}
      >
        <div
          className="pixel"
          style={{
            fontSize: 18,
            color: "var(--magenta)",
            marginBottom: 16,
          }}
        >
          JUEGO NO ENCONTRADO
        </div>
        <div style={{ marginBottom: 24 }}>
          El juego que buscas no existe en el Vault.
        </div>
        <Link href="/biblioteca" className="btn lg">
          VOLVER A LA BIBLIOTECA
        </Link>
      </div>
    );
  }

  return (
    <div className="av-detail fade-in">
      <div>
        <div className="detail-cover">
          <div className={"cover-bg " + game.cover} />
        </div>
        <div style={{ marginTop: 20 }} className="detail-info">
          <div className="detail-tags">
            <span>{game.cat}</span>
            <span>1 JUGADOR</span>
            <span>TECLADO / TÁCTIL</span>
            <span>RETRO 1985</span>
          </div>
          <h2 className="neon-cyan">{game.title}</h2>
          <p>{game.long}</p>
          <div className="stat-strip">
            <div>
              <div className="l">Partidas</div>
              <div className="v">{game.plays}</div>
            </div>
            <div>
              <div className="l">Mejor global</div>
              <div
                className="v"
                style={{
                  color: "var(--magenta)",
                  textShadow: "0 0 6px rgba(255,0,110,0.5)",
                }}
              >
                {game.best.toLocaleString("es-ES")}
              </div>
            </div>
            <div>
              <div className="l">Dificultad</div>
              <div
                className="v"
                style={{
                  color: "var(--yellow)",
                  textShadow: "0 0 6px rgba(245,255,0,0.5)",
                }}
              >
                ★ ★ ★ ☆ ☆
              </div>
            </div>
          </div>
          <div className="detail-actions">
            <Link href={`/player/${game.id}`} className="btn xl pulse">
              ▶ JUGAR AHORA
            </Link>
            <Link href="/biblioteca" className="btn ghost lg">
              VOLVER AL VAULT
            </Link>
          </div>
        </div>
      </div>

      <aside>
        <Leaderboard scores={scores} />
      </aside>
    </div>
  );
}
