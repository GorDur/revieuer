import { useState } from "react";
import { Filters } from "../components/SideMenu";
import { Movie } from "./useFindById";
import { getMovieDetailsById } from "./getMovieDetailsById";

export interface SearchResult {
  imdb_id: string;
  title: string;
}

interface ApiResponse {
  results: SearchResult[];
}

export function useMovieSearch() {
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const searchMovies = async (searchTerm: string, filters?: Filters) => {
    if (!searchTerm.trim()) {
      setResults([]);
      return;
    }

    const options = {
      method: "GET",
      headers: {
        "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
        "x-rapidapi-host": import.meta.env.VITE_RAPIDAPI_HOST1,
      },
    };

    setLoading(true);
    setError(null);

    try {
      const url = `https://moviesminidatabase.p.rapidapi.com/movie/imdb_id/byTitle/${encodeURIComponent(
        searchTerm
      )}/`;
      const response = await fetch(url, options);
      const result = (await response.json()) as ApiResponse;
      const data = result?.results || [];

      const escapedQuery = searchTerm.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const exactWordRE = new RegExp(`\\b${escapedQuery}\\b`, "i");

      const matched = data
        .filter((item) => exactWordRE.test(item.title))
        .slice(0, 100);

      const enrichedResults = await Promise.all(
        matched.map(async (movie) => {
          try {
            const details = await getMovieDetailsById(movie.imdb_id);
            return details;
          } catch (e) {
            console.warn(`Failed to get details for ${movie.imdb_id}`, e);
            return null;
          }
        })
      );

      const filteredResults = enrichedResults.filter(Boolean) as Movie[];

      const filtered = filteredResults.filter((movie) => {
        const genreMatch =
          !filters?.genres.length ||
          movie.gen.some((g) => filters.genres.includes(g.genre));

        const ratingMatch =
          movie.rating >= (filters?.ratingRange.min ?? 0) &&
          movie.rating <= (filters?.ratingRange.max ?? 10);

        return genreMatch && ratingMatch;
      });

      setResults(filtered.slice(0, 30));
      console.log("Filtered and enriched search results:", filtered);
    } catch (err) {
      setError("Failed to fetch movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, searchMovies, loading, error };
}
