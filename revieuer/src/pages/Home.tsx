import { useEffect, useState } from "react";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { useStartMovies } from "../hooks/useStartMovies";
import SideMenu from "../components/SideMenu";
import MovieList from "../components/MovieList";

const Home: React.FC = () => {
  const { searchMovies, results, loading, error } = useMovieSearch();
  const { startResults, startMovies, startLoading, startError } = useStartMovies();

  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    startMovies();
  }, []);

  // Wrap searchMovies to mark that a search has been made
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleSearch = async (...args: any[]) => {
    setHasSearched(true);
    await searchMovies(...args);
  };

  const showStartMovies = !hasSearched;

  return (
    <div className="flex">
      <SideMenu
        searchMovies={handleSearch}
        results={showStartMovies ? startResults : results}
        loading={showStartMovies ? startLoading : loading}
        error={showStartMovies ? startError : error}
      />
      <MovieList results={showStartMovies ? startResults : results} />
    </div>
  );
};

export default Home;