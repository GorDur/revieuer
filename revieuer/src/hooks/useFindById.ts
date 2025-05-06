import { useState } from "react";

export interface Movie {
  imdb_id: string;
  title: string;
  rating: number;
  image_url?: string;
  plot: string;
  year: number;
  description: string;
  release: string;
  trailer: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  gen: any[];
}

export function useFindById() {
  const [result, setResult] = useState<Movie | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const findById = async (ID: string) => {
    if (!ID) return;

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
      const url = `https://moviesminidatabase.p.rapidapi.com/movie/id/${encodeURIComponent(ID)}/`;
      const response = await fetch(url, options);
      const result = await response.json();
      setResult(result?.results ?? null);
      console.log("Search result:", result?.results);
    } catch (err) {
      setError("Failed to fetch movie");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { result, findById, loading, error };
}
