/*
  MovieView.tsx
    - SideMenu
    - MovieList or MoviePage

  Depending on the url (is there an id?), we either render MovieList, which shows movies
  as thumbnails, or MoviePage, which shows a full description of a movie.
  Here, we have the functions that handle search and applying the filters.
*/

import { useParams, useNavigate } from "react-router-dom";
import { useCallback, useEffect, useRef, useState } from "react";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { useStartMovies } from "../hooks/useStartMovies";
import SideMenu from "../components/SideMenu";
import MoviePage from "../components/MoviePage";
import MovieList from "../components/MovieList";
import { Filters } from "../components/SideMenu";
import { useGenreSearch } from "../hooks/useGenreSearch";
import { Movie } from "../hooks/useFindById";
import { filterMoviesLocally } from "../hooks/filterMovies";
import { getMovieDetailsById } from "../hooks/getMovieDetailsById";

const MovieView: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();

  const { searchMovies, results, loading, error } = useMovieSearch();
  const { startResults, startMovies, startLoading, startError } =
    useStartMovies();
  const {
    searchGenreOnly,
    results: genreResults,
    loading: genreLoading,
    error: genreError,
  } = useGenreSearch();

  const [filteredGenreResults, setFilteredGenreResults] = useState<Movie[]>([]);
  const [hasFilteredGenreSearchRun, setHasFilteredGenreSearchRun] =
    useState(false);

  const [hasSearched, setHasSearched] = useState(false);
  const [isEnriching, setIsEnriching] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<Filters>({
    genres: [],
    ratingRange: { min: 0, max: 10 },
  });
  const [searchTerm, setSearchTerm] = useState("");

  const isFirstLoad = useRef(true);

  // Load initial movies
  useEffect(() => {
    if (isFirstLoad.current) {
      startMovies();
      isFirstLoad.current = false;
    }
  }, [startMovies]);

  // Trigger search from input
  const handleSearch = useCallback(
    async (query: string) => {
      setHasSearched(true);
      setSearchTerm(query);
      await searchMovies(query, filters); // use current filters
      navigate("/");
    },
    [navigate, searchMovies, filters]
  );

  // Apply filters from the UI
  const handleApplyFilters = async (
    newFilters: Filters,
    currentSearch: string
  ) => {
    setFilters(newFilters);

    if (searchTerm.trim()) {
      // Search term exists — use regular search
      setSearchTerm(currentSearch);
      await searchMovies(currentSearch, newFilters);
    } else if (newFilters.genres.length > 0) {
      // No search term — fetch by first genre
      const baseGenre = newFilters.genres[0];
      await searchGenreOnly(baseGenre);
    }

    setHasSearched(true);
    navigate("/");
  };

  const handleResetFilters = () => {
    setHasSearched(false);
    setFilters({ genres: [], ratingRange: { min: 0, max: 10 } });
    setSearchTerm("");
    setFilteredGenreResults([]);
    startMovies();
  };

  useEffect(() => {
    /*
    Here, we enrich and filter results for when we search without search searchTerm
    and only genre and rating. Basically, we have our genre results (pick top 20)
    from our genre search, and with that we can apply local filtering with the results
    of the genres and rating range i filters.
    */
    const enrichAndFilter = async () => {
      if (!searchTerm && filters.genres.length > 0 && genreResults.length > 0) {
        setIsEnriching(true);
        const enriched: Movie[] = [];

        const top20 = genreResults.slice(0, 20);

        for (const basic of top20) {
          try {
            const detailed = await getMovieDetailsById(basic.imdb_id);
            if (detailed) {
              enriched.push(detailed);
            }
          } catch (err) {
            console.error(`Error fetching details for ${basic.imdb_id}:`, err);
          }
        }

        const localFilters = {
          ...filters,
          genres: filters.genres.slice(1), // exclude first genre used in search
        };
        const filtered = filterMoviesLocally(enriched, localFilters);
        setFilteredGenreResults(filtered);
        setHasFilteredGenreSearchRun(true);
        setIsEnriching(false);
      }
    };

    enrichAndFilter();
  }, [genreResults, filters, searchTerm, setFilteredGenreResults]);

  const isLoading = searchTerm
    ? loading
    : filters.genres.length > 0
      ? genreLoading || isEnriching
      : startLoading;

  const anyError = searchTerm
    ? error
    : filters.genres.length > 0
      ? genreError
      : startError;

  // Rendering logic
  const showGenreOnly = filters.genres.length > 0 && !searchTerm.trim();
  const showSearchResults = searchTerm.trim() !== "";
  const showStartResults = !showGenreOnly && !showSearchResults;

  const noFilteredResults =
    hasFilteredGenreSearchRun && filteredGenreResults.length === 0;

  const noResults = hasSearched && results.length === 0;

  /*
  For when we render MovieList, we have different results based on what type
  of search the user has done.
  */
  const renderContent = () => {
    if (isLoading) {
      return <p className="text-white">Loading movies...</p>;
    }

    if (showGenreOnly) {
      return (
        <>
          {noFilteredResults && (
            <p className="text-white mt-4">
              No movies found matching all selected genres and filters.
            </p>
          )}
          <MovieList results={filteredGenreResults} />
        </>
      );
    }

    if (showSearchResults) {
      return (
        <>
          {noResults && (
            <p className="text-white mt-4">
              No movies found matching search query.
            </p>
          )}
          <MovieList results={results} />
        </>
      );
    }

    if (showStartResults) return <MovieList results={startResults} />;
  };

  return (
    <div className="flex h-full w-full bg-gray-800 overflow-x-hidden">
      <SideMenu
        onSearch={handleSearch}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        loading={isLoading}
        error={anyError}
        onApplyFilters={handleApplyFilters}
        onResetMovies={handleResetFilters}
      />

      <div
        className="flex-1 overflow-y-auto p-4"
        style={{ height: "calc(100vh - 64px)" }}
      >
        {id ? <MoviePage /> : renderContent()}
      </div>
    </div>
  );
};

export default MovieView;
