import { useEffect, useState } from "react";
type StoragePort = Pick<Storage, "getItem" | "setItem">;
export function useSaved<T>(
  key: string,
  fallback: T,
  storage: StoragePort = localStorage,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = storage.getItem(key);
      return raw === null ? fallback : (JSON.parse(raw) ?? fallback);
    } catch {
      return fallback;
    }
  });
  useEffect(() => {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch {
      console.warn("Local storage unavailable");
    }
  }, [key, value, storage]);
  return [value, setValue] as const;
}
