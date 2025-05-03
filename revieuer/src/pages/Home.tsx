import { useMovieSearch } from "../hooks/useMovieSearch";
import SideMenu from "../components/SideMenu";
import MovieList from "./MovieList";

const Home: React.FC = () => {
  const { searchMovies, results, loading, error } = useMovieSearch();

  return (
    <div className="flex">
      <SideMenu
        searchMovies={searchMovies}
        results={results}
        loading={loading}
        error={error}
      />
      <MovieList results={results} />
    </div>
  );
};

export default Home;


