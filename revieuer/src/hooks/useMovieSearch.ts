import { useState } from "react";

export interface SearchResult {
  imdb_id: string;
  title: string;
}

interface ApiResponse {
  results: SearchResult[];
}

export function useMovieSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const searchMovies = async (searchTerm: string) => {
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

      const filtered = data
        .filter((item) => exactWordRE.test(item.title))
        .slice(0, 30);

      setResults(filtered);
      console.log("Search results:", filtered);
    } catch (err) {
      setError("Failed to fetch movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, searchMovies, loading, error };
}
