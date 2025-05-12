import { useEffect, useState } from "react";
import { Filters } from "../components/SideMenu";
import { Movie, useFindById } from "./useFindById";
import { SearchResult } from "./useMovieSearch";

export function useApplyFilters(
  filters: Filters,
  searchResults: SearchResult[]
) {
  const { findById } = useFindById();
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      setLoading(true);
      const fetchedMovies: Movie[] = [];

      for (const sr of searchResults) {
        const movie = await findById(sr.imdb_id);
        if (movie) fetchedMovies.push(movie);
      }

      console.log(fetchedMovies);

      const filteredMovies = fetchedMovies.filter((movie) => {
        // Check if at least one genre matches
        const genreMatch =
          filters.genres.length > 0
            ? movie.gen.some((g) => filters.genres.includes(g.genre))
            : true;

        // Check if the rating is within the specified range
        const ratingMatch =
          movie.rating >= filters.ratingRange.min &&
          movie.rating <= filters.ratingRange.max;

        return genreMatch && ratingMatch;
      });

      setMovies(filteredMovies);
      setLoading(false);
    };

    if (searchResults.length > 0) {
      fetchMovies();
    } else {
      setMovies([]);
    }
  }, [filters, searchResults]);

  return { movies, loading };
}
