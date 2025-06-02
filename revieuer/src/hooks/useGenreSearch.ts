/*
  Hook function for when we are searching based on genre. The search results
  looks the same as in useMovieSearch, so we use SearchResult[] which for each
  entry only contain the imdb id and title. The result is casted as Movie[] for
  easier parsing later on in MovieView.
*/

import { useState } from "react";
import { Movie } from "./useFindById";
import { SearchResult } from "./useMovieSearch";

interface ApiResponse {
  results: SearchResult[];
}

export function useGenreSearch() {
  const [results, setResults] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const searchGenreOnly = async (baseGenre: string) => {
    if (!baseGenre) return;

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
      const url = `https://moviesminidatabase.p.rapidapi.com/movie/byGen/${encodeURIComponent(
        baseGenre
      )}/`;
      const response = await fetch(url, options);
      const result = (await response.json()) as ApiResponse;
      const data = result?.results || [];
      setResults(data as Movie[]);
    } catch (err) {
      setError("Failed to fetch movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { searchGenreOnly, results, loading, error };
}
