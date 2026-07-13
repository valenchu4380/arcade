"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useRouter } from "next/navigation";
import { GAMES } from "@/lib/data";
import { useAuth } from "@/components/AuthContext";
import HUD from "./HUD";
import CRTScreen from "./CRTScreen";
import GameOverModal from "./GameOverModal";

export default function GamePlayer({ id }: { id: string }) {
  const router = useRouter();
  const { user, saveScore } = useAuth();

  const game = GAMES.find((g) => g.id === id);

  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [level, setLevel] = useState(1);
  const [paused, setPaused] = useState(false);
  const [over, setOver] = useState(false);
  const lastLevelThreshold = useRef(0);

  const [playerName, setPlayerName] = useState(
    user ? user.name : "INVITADO",
  );
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (!game) return;
    if (over || paused) return;
    const t = setInterval(
      () => setScore((s) => s + Math.floor(10 + Math.random() * 90)),
      220,
    );
    return () => clearInterval(t);
  }, [over, paused, game]);

  useEffect(() => {
    const currentThreshold = Math.floor(score / 2500);
    if (currentThreshold > lastLevelThreshold.current) {
      setLevel((l) => l + 1);
      lastLevelThreshold.current = currentThreshold;
    }
  }, [score]);

  const endGame = useCallback(() => setOver(true), []);
  const restart = useCallback(() => {
    setScore(0);
    setLives(3);
    setLevel(1);
    lastLevelThreshold.current = 0;
    setPaused(false);
    setOver(false);
    setSaved(false);
  }, []);

  const handleSave = useCallback(() => {
    if (!game) return;
    saveScore({ game: game.id, score, name: playerName });
    setSaved(true);
  }, [game, score, playerName, saveScore]);

  const togglePause = useCallback(() => {
    setPaused((p) => !p);
  }, []);

  const goBack = useCallback(() => {
    if (game) {
      router.push(`/detalle/${game.id}`);
    } else {
      router.push("/biblioteca");
    }
  }, [game, router]);

  useEffect(() => {
    if (user && playerName === "INVITADO") setPlayerName(user.name);
  }, [user, playerName]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        togglePause();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [togglePause]);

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
          El juego que buscas no existe.
        </div>
        <button
          className="btn lg"
          onClick={() => router.push("/biblioteca")}
        >
          VOLVER A LA BIBLIOTECA
        </button>
      </div>
    );
  }

  return (
    <div className="av-player fade-in">
      <HUD
        name={playerName}
        score={score}
        lives={lives}
        level={level}
        paused={paused}
        onTogglePause={togglePause}
        onEnd={endGame}
        onExit={goBack}
      />

      <CRTScreen title={game.title} paused={paused} cover={game.cover} />

      {over && (
        <GameOverModal
          score={score}
          playerName={playerName}
          saved={saved}
          onNameChange={setPlayerName}
          onSave={handleSave}
          onRestart={restart}
          onExit={() => router.push("/biblioteca")}
        />
      )}
    </div>
  );
}
