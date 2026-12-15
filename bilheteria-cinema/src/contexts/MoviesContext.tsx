import { createContext, type ReactNode, useContext } from "react";
import { useMovies } from "../hooks/useMovies";

type MoviesContextType = ReturnType<typeof useMovies>;

const MoviesContext = createContext<MoviesContextType | undefined>(undefined);

export const MoviesProvider = ({ children }: { children: ReactNode }) => {
  const value = useMovies();

  return (
    <MoviesContext.Provider value={value}>{children}</MoviesContext.Provider>
  );
};

export const useMoviesContext = () => {
  const context = useContext(MoviesContext);

  if (context === undefined) {
    throw new Error(
      "useMoviesContext precisa ser usado dentro de um MoviesProvider",
    );
  }
  return context;
};
