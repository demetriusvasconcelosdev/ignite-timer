import React, { useEffect, useState } from "react";
import * as domain from "../domain/cycles";
import { useWorkspace } from "../application/useWorkspace";
export function App() {
  const { active, left, stop, tick, history, set } = useWorkspace();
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
            const task = String(f.get("task")).trim();
            if (!task) return;
            const now = Date.now();
            tick(now);
            set([domain.start(task, minutes, now), ...history]);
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
