import type { Movie } from "../data/movies";
import { generateSessions } from "../utils/sessions";

export interface TmdbMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  genre_ids: number[];
  vote_average: number;
}

export interface TmdbMovieListResponse {
  page: number;
  results: TmdbMovie[];
  total_pages: number;
}

export interface TmdbGenre {
  id: number;
  name: string;
}

export interface TmdbGenreListResponse {
  genres: TmdbGenre[];
}

const BASE_URL = "https://api.themoviedb.org/3";

async function tmdbGet<T>(path: string): Promise<T> {
  const url = new URL(`${BASE_URL}${path}`);
  url.searchParams.set("language", "pt-BR");
  url.searchParams.set("region", "BR");

  const response = await fetch(url, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Erro ${response.status} ao buscar ${path} no TMDB`);
  }

  return (await response.json()) as T;
}

export function fetchNowPlaying() {
  return tmdbGet<TmdbMovieListResponse>("/movie/now_playing");
}

export function fetchGenres() {
  return tmdbGet<TmdbGenreListResponse>("/genre/movie/list");
}

const IMAGE_URL = "https://image.tmdb.org/t/p";

function toMovie(
  movie: TmdbMovie,
  genreNames: Map<number, string>,
  featured: boolean,
): Movie {
  return {
    id: movie.id,
    title: movie.title,
    tagline: "",
    description: movie.overview || "Sinopse não disponível",
    genre: movie.genre_ids.map((id) => genreNames.get(id) ?? "Outros"),
    rating: movie.vote_average,
    duration: "",
    classification: "N/I",
    format: ["STANDARD"],
    featured,
    poster: movie.poster_path
      ? `${IMAGE_URL}/w500${movie.poster_path}`
      : "https://placehold.co/400x600?text=Sem+Poster",
    backdrop: movie.backdrop_path
      ? `${IMAGE_URL}/w1280${movie.backdrop_path}`
      : "https://placehold.co/1400x600?text=Sem+Imagem",
    sessions: generateSessions(movie.id),
  };
}

export async function fetchMovies(): Promise<Movie[]> {
  const [nowPlaying, genreList] = await Promise.all([
    fetchNowPlaying(),
    fetchGenres(),
  ]);

  const genreNames = new Map(
    genreList.genres.map((genre) => [genre.id, genre.name]),
  );

  return nowPlaying.results.map((movie, index) =>
    toMovie(movie, genreNames, index === 0),
  );
}
