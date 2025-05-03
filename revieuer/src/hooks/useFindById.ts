import { useState, useEffect } from "react";

export interface Other {
  gen: Array<{ id: number; genre: string }>;
  keywords: Array<{ id: number; keyword: string }>;
}

export interface MovieDetail {
  imdb_id: string;
  title: string;
  year: number;
  popularity: number;
  description: string;
  content_rating: string;
  movie_length: number;
  rating: number;
  created_at: string;
  trailer: string;
  image_url: string;
  release: string;
  plot: string;
  banner: string;
  type: string;
  more_like_this: Other;
}

interface ApiResponse {
  results: MovieDetail;
}

export function useFindById(ids: string[]) {
  const [details, setDetails] = useState<MovieDetail[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (ids.length === 0) {
      setDetails([]);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    (async () => {
      try {
        const options = {
          method: "GET",
          headers: {
            "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
            "x-rapidapi-host": import.meta.env.VITE_RAPIDAPI_HOST1,
          },
        };

        const promises = ids.map((id) =>
          fetch(
            `https://moviesminidatabase.p.rapidapi.com/movie/id/${encodeURIComponent(
              id
            )}/`,
            options
          )
            .then((r) => r.json())
            .then((json: ApiResponse) => json.results)
        );

        const resultArray = await Promise.all(promises);
        if (!cancelled) setDetails(resultArray);
      } catch (err) {
        console.error(err);
        if (!cancelled) setError("Failed to fetch movie details");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [ids]);

  return { details, loading, error };
}