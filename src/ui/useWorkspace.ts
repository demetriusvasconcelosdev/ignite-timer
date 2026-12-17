import { useState, useEffect } from "react";
import * as domain from "../domain/cycles";
import { useSaved } from "./useSaved";
import type { StoragePort } from "../application/persistence";
export function useWorkspace(store: StoragePort) {
  type Session = domain.Session;
  const [history, set] = useSaved<Session[]>(store, []);
  const [now, tick] = useState(Date.now());
  const first = history[0],
    active = first?.status === "Em andamento";
  const left = active ? domain.remaining(first.end, now) : 0;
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

  function begin(task: string, minutes: number) {
    const time = Date.now();
    const session = domain.start(task, minutes, time);
    tick(time);
    set((current) => [session, ...current]);
  }
  return { active, left, stop, begin, history };
}
