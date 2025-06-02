/*
  Hook fo getting the starting movies on the home page. We use the api to
  get the top 30 rated movies it provides. This is what will be shown if
  there are no filters or search term.
*/

import { useState } from "react";

export interface StartMovie {
  imdb_id: string;
  title: string;
  rating: number;
}

export function useStartMovies() {
  const [startResults, setResults] = useState<StartMovie[]>([]);
  const [startLoading, setLoading] = useState(false);
  const [startError, setError] = useState<null | string>(null);

  const startMovies = async () => {
    const startResults = localStorage.getItem("startResults");
    if (startResults) {
      setResults(JSON.parse(startResults));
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
      const url = `https://moviesminidatabase.p.rapidapi.com/movie/order/byRating/`;
      const response = await fetch(url, options);
      const result = await response.json();
      const data = (result?.results || []).slice(0, 30);
      setResults(data);
      localStorage.setItem("startResults", JSON.stringify(data));
      console.log("Search results:", data);
    } catch (err) {
      setError("Failed to fetch movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { startResults, startMovies, startLoading, startError };
}
