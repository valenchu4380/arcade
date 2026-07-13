"use client";

interface GameOverModalProps {
  score: number;
  playerName: string;
  saved: boolean;
  onNameChange: (name: string) => void;
  onSave: () => void;
  onRestart: () => void;
  onExit: () => void;
}

export default function GameOverModal({
  score,
  playerName,
  saved,
  onNameChange,
  onSave,
  onRestart,
  onExit,
}: GameOverModalProps) {
  return (
    <div className="modal-bd" onClick={() => {}}>
      <div className="modal">
        <h2>FIN DEL JUEGO</h2>
        <div className="final-label">PUNTUACIÓN FINAL</div>
        <div className="final">{score.toLocaleString("es-ES")}</div>
        {!saved ? (
          <>
            <div className="input-row">
              <input
                value={playerName}
                onChange={(e) =>
                  onNameChange(e.target.value.toUpperCase().slice(0, 10))
                }
                placeholder="TUS INICIALES"
              />
              <button className="btn yellow" onClick={onSave}>
                GUARDAR PUNTUACIÓN
              </button>
            </div>
          </>
        ) : (
          <div className="toast-saved">▸ PUNTUACIÓN GUARDADA_</div>
        )}
        <div className="actions">
          <button className="btn" onClick={onRestart}>
            JUGAR DE NUEVO
          </button>
          <button className="btn magenta" onClick={onExit}>
            VOLVER AL VAULT
          </button>
        </div>
      </div>
    </div>
  );
}
