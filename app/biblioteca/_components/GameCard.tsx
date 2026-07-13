"use client";

import { useRef } from "react";
import Link from "next/link";
import type { Game } from "@/lib/types";

export default function GameCard({ game }: { game: Game }) {
  const tiltRef = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = tiltRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `translateY(-6px) rotateX(${-py * 6}deg) rotateY(${px * 8}deg)`;
  };

  const onLeave = () => {
    const el = tiltRef.current;
    if (!el) return;
    el.style.transform = "";
  };

  const btnClass =
    game.color === "magenta"
      ? "btn magenta"
      : game.color === "yellow"
        ? "btn yellow"
        : "btn";

  return (
    <div
      ref={tiltRef}
      className="card"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <Link href={`/detalle/${game.id}`} className="cover">
        <div className={"cover-bg " + game.cover} />
        <div className="label">{game.cat}</div>
      </Link>
      <div className="meta">
        <Link href={`/detalle/${game.id}`}>
          <div className="title">{game.title}</div>
          <div className="desc">{game.short}</div>
        </Link>
        <div className="row">
          <div className="score-badge">
            <span>MEJOR PUNTUACIÓN</span>
            <b>{game.best.toLocaleString("es-ES")}</b>
          </div>
          <Link href={`/player/${game.id}`} className={btnClass}>
            JUGAR
          </Link>
        </div>
      </div>
    </div>
  );
}
