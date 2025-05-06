import { useParams, useNavigate } from "react-router-dom";
import { useMovieSearch } from "../hooks/useMovieSearch";
import { useFilterMovies } from "../hooks/useFilterMovies";
import SideMenu from "../components/SideMenu";
import MoviePage from "../components/MoviePage";
import MovieList from "../components/MovieList";
import { useState } from "react";

const MovieView: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const navigate = useNavigate();
  const { searchMovies, results, loading, error } = useMovieSearch();
  const { filterMovies, results: genreResults } = useFilterMovies();

  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);

  const handleSearch = async (query: string) => {
    await searchMovies(query);
    console.log("Genre results:", genreResults);
    navigate("/");
  };

  const handleFilterGenre = async (genre: string) => {
    setSelectedGenre(genre);
    await filterMovies(genre);
  };

  const combinedResult =
  selectedGenre && genreResults.length > 0
    ? results.filter((movie) => {
        const match = genreResults.find((g) => g.title === movie.title);
        if (!match) {
          console.log(`Search movie "${movie.title}" not in genre results`);
        }
        return match;
      })
    : results;

  return (
    <div className="flex">
      <SideMenu
        searchMovies={searchMovies}
        onSearch={handleSearch}
        onFilterGenre={handleFilterGenre}
        results={results}
        loading={loading}
        error={error}
      />
      <div className="flex-1 p-4">
        {id ? <MoviePage /> : <MovieList results={combinedResult} />}
      </div>
    </div>
  );
};

export default MovieView;
