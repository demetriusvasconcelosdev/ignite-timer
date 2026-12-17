import { useEffect, useState } from "react";
import { repository, type StoragePort } from "../application/persistence";
export function useSaved<T>(store: StoragePort, initial: T) {
  const [data] = useState(() => repository(store, initial));
  const [value, set] = useState<T>(() => data.load());
  useEffect(() => {
    if (!data.save(value)) console.warn("Local storage unavailable");
  }, [value, data]);
  return [value, set] as const;
}
