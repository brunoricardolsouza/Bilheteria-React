import { useEffect, useState } from "react";
import type { Snack } from "../data/snacks";
import { fetchSnacks } from "../services/snacks";

export function useSnacks() {
  const [snacks, setSnacks] = useState<Snack[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadSnacks() {
      try {
        const data = await fetchSnacks();
        if (!ignore) setSnacks(data);
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "Erro desconhecido");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadSnacks();

    return () => {
      ignore = true;
    };
  }, []);

  return { snacks, loading, error };
}
