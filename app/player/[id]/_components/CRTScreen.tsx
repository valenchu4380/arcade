"use client";

import { useMemo } from "react";

interface CRTScreenProps {
  title: string;
  paused: boolean;
  cover?: string;
}

function ArenaContent({ cover }: { cover: string }) {
  return useMemo(() => {
    switch (cover) {
      case "cover-bricks":
        return (
          <>
            <div className="abs-pixel" style={{ bottom: "18%", left: "30%", width: 40, height: 10, background: "var(--cyan)", boxShadow: "0 0 10px var(--cyan)", animation: "slideX 2.4s ease-in-out infinite alternate" }} />
            <div className="abs-pixel" style={{ top: "25%", left: "50%", width: 10, height: 10, borderRadius: "50%", background: "var(--yellow)", boxShadow: "0 0 8px var(--yellow)", animation: "bounceArc 1.8s ease-in-out infinite alternate" }} />
          </>
        );
      case "cover-tetro":
        return (
          <>
            {[0, 1, 2].map((i) => (
              <div key={i} className="abs-pixel" style={{
                top: `${12 + i * 18}%`, left: `${30 + i * 14}%`,
                width: 32, height: 32,
                background: i === 0 ? "var(--cyan)" : i === 1 ? "var(--magenta)" : "var(--yellow)",
                boxShadow: `0 0 8px ${i === 0 ? "var(--cyan)" : i === 1 ? "var(--magenta)" : "var(--yellow)"}`,
                opacity: 0.7, clipPath: "polygon(0 0,100% 0,100% 100%,0 100%)",
                animation: `falling ${2 + i * 0.6}s ease-in infinite`,
              }} />
            ))}
          </>
        );
      case "cover-snake":
        return (
          <>
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={i} className="abs-pixel" style={{
                width: 12, height: 12,
                background: i === 0 ? "var(--green)" : "rgba(0,255,136,0.5)",
                boxShadow: i === 0 ? "0 0 8px var(--green)" : "none",
                animation: `snakeMove ${3 + i * 0.15}s ease-in-out infinite`,
                animationDelay: `${i * 0.12}s`,
              }} />
            ))}
            <div className="abs-pixel" style={{
              top: "46%", left: "68%", width: 8, height: 8, borderRadius: "50%",
              background: "var(--magenta)", boxShadow: "0 0 8px var(--magenta)",
              animation: "pulse 1.2s ease-in-out infinite",
            }} />
          </>
        );
      case "cover-glot":
        return (
          <>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="abs-pixel" style={{
                width: 10, height: 10, borderRadius: "50%",
                background: i === 2 ? "var(--cyan)" : "var(--ink-faint)",
                boxShadow: i === 2 ? "0 0 8px var(--cyan)" : "none",
                animation: `ghostGlide ${4 + i}s ease-in-out infinite`,
                animationDelay: `${i * 1.2}s`,
              }} />
            ))}
            {[0, 1, 2, 3, 4].map((i) => (
              <div key={`d${i}`} className="abs-pixel" style={{
                width: 4, height: 4, borderRadius: "50%",
                background: "var(--yellow)",
                top: `${30 + i * 12}%`, left: `${20 + i * 15}%`,
                animation: "pulse 0.8s ease-in-out infinite",
                animationDelay: `${i * 0.15}s`,
              }} />
            ))}
          </>
        );
      case "cover-invaders":
        return (
          <>
            {[0, 1, 2].map((row) =>
              [0, 1, 2, 3].map((col) => (
                <div key={`${row}-${col}`} className="abs-pixel" style={{
                  width: 10, height: 10,
                  top: `${15 + row * 16}%`, left: `${20 + col * 18}%`,
                  background: row === 0 ? "var(--green)" : row === 1 ? "var(--magenta)" : "var(--ink-faint)",
                  boxShadow: row === 0 ? "0 0 6px var(--green)" : row === 1 ? "0 0 6px var(--magenta)" : "none",
                  animation: `drift ${2.4 + col * 0.2}s ease-in-out infinite`,
                  animationDelay: `${row * 0.3 + col * 0.1}s`,
                }} />
              ))
            )}
            <div className="abs-pixel" style={{
              bottom: "18%", left: "46%",
              width: 0, height: 0,
              borderLeft: "10px solid transparent", borderRight: "10px solid transparent", borderBottom: "16px solid var(--cyan)",
              filter: "drop-shadow(0 0 6px var(--cyan))",
              animation: "bob 1.6s ease-in-out infinite",
            }} />
          </>
        );
      case "cover-rocas":
        return (
          <>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="abs-pixel" style={{
                width: `${20 + i * 8}px`, height: `${20 + i * 8}px`,
                borderRadius: i === 1 ? "40%" : "50%",
                background: `rgba(120,120,140,${0.4 + i * 0.1})`,
                boxShadow: "inset 2px 2px 4px rgba(255,255,255,0.1)",
                animation: `drift ${6 + i * 1.5}s ease-in-out infinite`,
                animationDelay: `${i * 1.8}s`,
              }} />
            ))}
            <div className="abs-pixel" style={{
              bottom: "20%", left: "44%",
              width: 0, height: 0,
              borderLeft: "12px solid transparent", borderRight: "12px solid transparent", borderBottom: "20px solid var(--yellow)",
              filter: "drop-shadow(0 0 8px var(--yellow))",
              animation: "bob 2.2s ease-in-out infinite",
            }} />
          </>
        );
      case "cover-rana":
        return (
          <>
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="abs-pixel" style={{
                top: `${22 + i * 16}%`, left: 0, right: 0, height: 2,
                background: `rgba(0,245,255,${0.12 + i * 0.06})`,
              }} />
            ))}
            {[0, 1, 2].map((i) => (
              <div key={`c${i}`} className="abs-pixel" style={{
                top: `${28 + i * 16}%`,
                width: 20, height: 12, borderRadius: "2px",
                background: ["var(--magenta)", "var(--yellow)", "var(--cyan)"][i],
                opacity: 0.5,
                animation: `slideX ${3 + i}s linear infinite`,
                animationDirection: i % 2 === 0 ? "normal" : "reverse",
              }} />
            ))}
          </>
        );
      case "cover-duelo":
        return (
          <>
            <div className="abs-pixel" style={{
              top: 0, bottom: 0, left: "50%", width: 2, marginLeft: -1,
              background: "repeating-linear-gradient(0deg, var(--ink-faint) 0 6px, transparent 6px 14px)",
              opacity: 0.4,
            }} />
            <div className="abs-pixel" style={{
              top: "30%", left: "8%", width: 6, height: 40,
              background: "var(--cyan)", boxShadow: "0 0 8px var(--cyan)",
              animation: "slideY 2.8s ease-in-out infinite",
            }} />
            <div className="abs-pixel" style={{
              top: "50%", right: "8%", width: 6, height: 40,
              background: "var(--magenta)", boxShadow: "0 0 8px var(--magenta)",
              animation: "slideY 3.2s ease-in-out infinite reverse",
            }} />
            <div className="abs-pixel" style={{
              top: "40%", left: "50%", width: 10, height: 10, marginLeft: -5, marginTop: -5,
              borderRadius: "50%",
              background: "var(--yellow)", boxShadow: "0 0 10px var(--yellow)",
              animation: "pingPong 2s ease-in-out infinite alternate",
            }} />
          </>
        );
      default:
        return (
          <>
            <div className="grid-floor" />
            <div className="enemy e1" />
            <div className="enemy e2" />
            <div className="enemy e3" />
            <div className="player-ship" />
          </>
        );
    }
  }, [cover]);
}

export default function CRTScreen({ title, paused, cover }: CRTScreenProps) {
  return (
    <div className="crt">
      <div className="crt-screen">
        <div className={"game-arena" + (cover ? " " + cover : "")}>
          {cover && <ArenaContent cover={cover} />}
          {paused && (
            <div
              className="crt-content"
              style={{ background: "rgba(0,0,0,0.6)", zIndex: 5 }}
            >
              <div>
                <div
                  className="pixel neon-yellow"
                  style={{ fontSize: 22 }}
                >
                  EN PAUSA
                </div>
                <div
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: "var(--ink-dim)",
                    marginTop: 10,
                    letterSpacing: "0.16em",
                  }}
                >
                  PULSA REANUDAR PARA CONTINUAR
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="crt-bottom">
        <span className="led">SEÑAL OK</span>
        <span>{title} · CRT-83 · 60 HZ</span>
        <span>CARGA · 1MB</span>
      </div>
    </div>
  );
}
