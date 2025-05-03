import { useState } from "react";

export interface SearchResult {
  id: string;
  title: string;
}

export function useMovieSearch() {
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const searchMovies = async (searchTerm: string) => {
    if (!searchTerm) return;
  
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
      const result = await response.json();
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const data = (result?.results || []).map((movie: any) => ({
        id: movie.imdb_id,
        title: movie.title,
      }));
      setResults(data);
      console.log("Mapped search results:", data);
    } catch (err) {
      setError("Failed to fetch movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, searchMovies, loading, error };
}
