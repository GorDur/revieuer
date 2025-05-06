import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { useStartMovies } from "../hooks/useStartMovies";
import SideMenu from "../components/SideMenu";
import MoviePage from "../components/MoviePage";
import MovieList from "../components/MovieList";

const MovieView: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { searchMovies, results, loading, error } = useMovieSearch();
  const { startResults, startMovies, startLoading, startError } = useStartMovies();

  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    startMovies();
  }, []);


  const handleSearch = async (...args: any[]) => {
    setHasSearched(true);
    await searchMovies(...args);
    navigate("/");
  };

  return (
    <div className="flex">
      <SideMenu
        onSearch={handleSearch}
        loading={!hasSearched ? loading : startLoading}
        error={!hasSearched ? error : startError}
      />
      <div className="flex-1 p-4">
        {id ? <MoviePage /> : <MovieList results={hasSearched ? results : startResults} />}
      </div>
    </div>
  );
};

export default MovieView;
