export interface StoragePort {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}
function valid(value: unknown, fallback: unknown): boolean {
  const fields = {
    task: "string",
    minutes: "number",
    end: "number",
    status: "string",
  };
  return (
    Array.isArray(value) &&
    value.every(
      (item) =>
        item !== null &&
        typeof item === "object" &&
        Object.entries(fields).every(
          ([key, type]) => typeof item[key] === type,
        ),
    )
  );
}
export function repository<T>(store: StoragePort, fallback: T) {
  const key = "timer";
  return {
    load(): T {
      try {
        const raw = store.getItem(key);
        if (raw === null) return fallback;
        const value: unknown = JSON.parse(raw);
        return valid(value, fallback) ? (value as T) : fallback;
      } catch {
        return fallback;
      }
    },
    save(value: T): boolean {
      try {
        store.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
  };
}
