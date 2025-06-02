/*
  Function to filter movies locally using a list of filterMoviesLocally
  containing both genres and rating ranges.
*/

import { Movie } from "./useFindById";
import { Filters } from "../components/SideMenu";

export function filterMoviesLocally(
  movies: Movie[],
  filters: Filters
): Movie[] {
  return movies.filter((movie) => {
    const genreMatch =
      filters.genres.length === 0 ||
      filters.genres.every((genre) => movie.gen.some((g) => g.genre === genre));

    const ratingMatch =
      movie.rating >= filters.ratingRange.min &&
      movie.rating <= filters.ratingRange.max;

    return genreMatch && ratingMatch;
  });
}
