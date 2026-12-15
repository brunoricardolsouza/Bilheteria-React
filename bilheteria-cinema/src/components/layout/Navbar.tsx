import { Link } from "react-router-dom";
import { useState, type ChangeEvent, type FocusEvent } from "react";
import Logo from "./Logo";
import { useDebounce } from "../../hooks/useDebounce";
import { useMemo } from "react";
import { useMoviesContext } from "../../contexts/MoviesContext";

interface NavItem {
  label: string;
  to: string;
}

const NAV_LINKS: NavItem[] = [
  { label: "Movies", to: "/" },
  { label: "Cinemas", to: "/" },
  { label: "Promotions", to: "/" },
];

const Navbar = () => {
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const { movies } = useMoviesContext();

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const searchResults = useMemo(() => {
    const term = debouncedSearchTerm.toLowerCase();
    if (!term) return [];
    return movies
      .filter((movie) => movie.title.toLowerCase().includes(term))
      .slice(0, 5);
  }, [debouncedSearchTerm, movies]);

  const handleSearchBlur = (e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setSearchOpen(false);
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950 border-b border-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Logo />

          <div className="hidden md:flex items-center gap-8 ml-10">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="text-sm font-bold text-gray-300 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-4">
          {searchOpen ? (
            <div className="relative" onBlur={handleSearchBlur}>
              <input
                autoFocus
                type="text"
                value={searchTerm}
                onChange={handleSearchChange}
                placeholder="Search movies..."
                className="bg-gray-900 border border-gray-700 rounded-md px-3 py-1.5 text-sm w-40 sm:w-56 focus:outline-none focus:border-red-500"
              />
              {searchTerm.trim() !== "" && (
                <div className="absolute top-full mt-2 right-0 w-64 bg-gray-900 border border-gray-800 rounded-md shadow-lg overflow-hidden z-50">
                  {searchResults.length === 0 ? (
                    <p className="text-gray-500 text-sm px-4 py-3">
                      Nenhum filme encontrado.
                    </p>
                  ) : (
                    searchResults.map((movie) => (
                      <Link
                        key={movie.id}
                        to={`/movie/${movie.id}`}
                        onClick={() => {
                          setSearchOpen(false);
                          setSearchTerm("");
                        }}
                        className="flex items-center gap-3 px-4 py-2 hover:bg-gray-800 transition-colors"
                      >
                        <img
                          src={movie.poster}
                          alt={movie.title}
                          className="w-8 h-12 object-cover rounded"
                        />
                        <span className="text-sm text-gray-200">
                          {movie.title}
                        </span>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>
          ) : (
            <button onClick={() => setSearchOpen(true)} aria-label="Search">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>
          )}
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="hidden sm:block text-sm font-bold text-gray-300 hover:text-white transition-colors ml-4"
            >
              Sign In
            </Link>
            <button className="bg-red-600 hover:bg-red-700 text-white text-sm font-medium px-5 py-2.5 rounded-md transition-colors">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
