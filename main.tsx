import "./style.css";
import React, { useState, useEffect } from "react";
import { createRoot } from "react-dom/client";

function useSaved<T>(name: string, initial: T) {
  const [state, set] = useState<T>(
    () => JSON.parse(localStorage.getItem(name) || "null") ?? initial,
  );
  useEffect(
    () => localStorage.setItem(name, JSON.stringify(state)),
    [name, state],
  );
  return [state, set] as const;
}
function money(amount: number) {
  return amount.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}
function App() {
  type Session = { task: string; end: number; minutes: number; status: string };
  const [history, set] = useSaved<Session[]>("timer", []);
  const [now, tick] = useState(Date.now());
  const first = history[0],
    active = first?.status === "Em andamento";
  const left = active ? Math.max(0, Math.ceil((first.end - now) / 1000)) : 0;
  function stop(status: string) {
    set([{ ...first, status }, ...history.slice(1)]);
  }
  useEffect(() => {
    if (!active) return;
    const id = setInterval(() => tick(Date.now()), 500);
    return () => clearInterval(id);
  }, [active]);
  useEffect(() => {
    if (active && left === 0) stop("Concluído");
  }, [active, left]);

  return (
    <>
      <header>
        <b>◈　Ignite Timer</b>
        
      </header>
      <h1>
        {[Math.floor(left / 60), left % 60]
          .map((x) => String(x).padStart(2, "0"))
          .join(" : ")}
      </h1>
      {active ? (
        <button onClick={() => stop("Interrompido")}>Interromper</button>
      ) : (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            const f = new FormData(e.currentTarget),
              minutes = Number(f.get("minutes"));
            tick(Date.now());
            set([
              {
                task: String(f.get("task")),
                minutes,
                end: Date.now() + minutes * 60000,
                status: "Em andamento",
              },
              ...history,
            ]);
          }}
        >
          <label>
            Projeto
            <input required name="task" />
          </label>
          <label>
            Minutos
            <input
              type="number"
              min="1"
              max="60"
              defaultValue={25}
              required
              name="minutes"
            />
          </label>
          <button>Começar</button>
        </form>
      )}
      <h2>Histórico</h2>
      {history.map((x) => (
        <article key={x.end}>
          <small>{x.status}</small>
          <p>
            {x.task} • {x.minutes} min
          </p>
        </article>
      ))}
    </>
  );
}
createRoot(document.getElementById("root")!).render(<App />);
