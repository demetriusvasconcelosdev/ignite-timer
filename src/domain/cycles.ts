export type Session = {
  task: string;
  end: number;
  minutes: number;
  status: string;
};
export function start(task: string, minutes: number, now: number): Session {
  if (!task.trim() || !Number.isInteger(minutes) || minutes < 1 || minutes > 60)
    throw Error("Invalid cycle");
  return {
    task: task.trim(),
    end: now + minutes * 60000,
    minutes,
    status: "Em andamento",
  };
}
export function remaining(end: number, now: number) {
  return Math.max(0, Math.ceil((end - now) / 1000));
}
