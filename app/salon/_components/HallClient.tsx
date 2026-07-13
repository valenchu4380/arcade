"use client";

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { GAMES } from "@/lib/data";
import { seededScores } from "@/lib/data";
import { useAuth } from "@/components/AuthContext";
import Podium from "./Podium";
import ScoreTable from "./ScoreTable";

export default function HallClient() {
  const router = useRouter();
  const { user } = useAuth();
  const [tab, setTab] = useState(GAMES[0].id);

  const scores = useMemo(
    () => seededScores(tab.length * 23 + 7, 12),
    [tab],
  );

  const game = GAMES.find((g) => g.id === tab);

  return (
    <div className="av-hall fade-in">
      <div className="hall-head">
        <h1>SALÓN DE LA FAMA</h1>
        <p
          className="pixel"
          style={{ fontSize: 10 }}
        >
          LOS NOMBRES QUE NUNCA SE BORRAN DE LA PANTALLA
        </p>
      </div>

      <div className="hall-tabs">
        {GAMES.map((g) => (
          <button
            key={g.id}
            className={"chip" + (tab === g.id ? " active" : "")}
            onClick={() => setTab(g.id)}
          >
            {g.title}
          </button>
        ))}
      </div>

      <Podium scores={scores} />

      <ScoreTable
        scores={scores}
        userName={user?.name ?? null}
        gameTitle={game?.title ?? ""}
      />

      <div style={{ textAlign: "center", marginTop: 32 }}>
        <button
          className="btn lg"
          onClick={() => router.push("/biblioteca")}
        >
          VOLVER A LA BIBLIOTECA
        </button>
      </div>
    </div>
  );
}
