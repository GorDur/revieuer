/*
  Main hook function for when we want to get full results for a certain movie
  based on an imdb id which is provided from searchMovies in useMovieSearch.
  Here we also have the interface Movie which represents the full movie object
  with all the data we need through out the code.
*/

import { useState, useCallback } from "react";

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

  const findById = useCallback(async (ID: string, data?: Movie) => {
    if (!ID) return;

    // If data is already passed (from cache), use it
    if (data) {
      setResult(data);
      return data;
    }

    // Check session storage before making a request
    const cachedMovie = sessionStorage.getItem(`movie_${ID}`);
    if (cachedMovie) {
      const parsedData = JSON.parse(cachedMovie);
      setResult(parsedData);
      return parsedData;
    }

    // If not cached, fetch from API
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
      const url = `https://moviesminidatabase.p.rapidapi.com/movie/id/${encodeURIComponent(
        ID
      )}/`;
      const response = await fetch(url, options);
      const result1 = await response.json();
      const movieData = result1?.results ?? null;
      setResult(movieData);

      // Store in cache for future use
      if (movieData) {
        sessionStorage.setItem(`movie_${ID}`, JSON.stringify(movieData));
      }

      return movieData;
    } catch (err) {
      setError("Failed to fetch movie");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  return { result, findById, loading, error };
}
