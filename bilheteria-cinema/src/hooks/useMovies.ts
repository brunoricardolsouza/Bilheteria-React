import { useEffect, useState } from "react";
import type { Movie } from "../data/movies";
import { fetchMovies } from "../services/tmdb";

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let ignore = false;

    async function loadMovies() {
      try {
        const data = await fetchMovies();
        if (!ignore) setMovies(data);
      } catch (err) {
        if (!ignore) {
          setError(err instanceof Error ? err.message : "error desconhecido!");
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    loadMovies();

    return () => {
      ignore = true;
    };
  }, []);

  return { movies, loading, error };
}
