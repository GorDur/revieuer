import { useParams, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { useStartMovies } from "../hooks/useStartMovies";
import SideMenu from "../components/SideMenu";
import MoviePage from "../components/MoviePage";
import MovieList from "../components/MovieList";
import { Filters } from "../components/SideMenu";

const MovieView: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { searchMovies, results, loading, error } = useMovieSearch();
  const { startResults, startMovies, startLoading, startError } =
    useStartMovies();

  const [hasSearched, setHasSearched] = useState(false);
  const [filters, setFilters] = useState<Filters>({
    genres: [],
    ratingRange: { min: 0, max: 10 },
  });

  const moviesToShow = hasSearched ? results : startResults;

  const [searchTerm, setSearchTerm] = useState("");

  const isFirstLoad = useRef(true);

  useEffect(() => {
    if (isFirstLoad.current) {
      startMovies();
      isFirstLoad.current = false;
    }
  }, []);

  const handleSearch = useCallback(
    async (query: string) => {
      setHasSearched(true);
      setSearchTerm(query);
      await searchMovies(query);
      navigate("/");
    },
    [navigate, searchMovies]
  );

  const handleApplyFilters = async (newFilters: Filters) => {
    setFilters(newFilters);
    console.log("filters:", newFilters);
    await searchMovies(searchTerm, newFilters);
    navigate("/");
  };

  const handleResetFilters = () => {
    setHasSearched(false);
    setFilters({ genres: [], ratingRange: { min: 0, max: 10 } });
    setSearchTerm("");
    startMovies();
  };

  return (
    <div className="flex h-screen w-screen bg-gray-800 overflow-x-hidden">
      <SideMenu
        onSearch={handleSearch}
        loading={!hasSearched ? loading : startLoading}
        error={!hasSearched ? error : startError}
        onApplyFilters={handleApplyFilters}
        onResetMovies={handleResetFilters}
      />
      <div
        className="flex h-screen w-full overflow-y-auto p-4"
        style={{ height: "calc(100vh - 64px)" }}
      >
        {id ? (
          <MoviePage />
        ) : (hasSearched ? loading : startLoading) ? (
          <p>Loading movies...</p>
        ) : (
          <MovieList results={moviesToShow} />
        )}
      </div>
    </div>
  );
};

export default MovieView;
