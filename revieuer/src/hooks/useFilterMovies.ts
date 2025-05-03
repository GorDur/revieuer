import { useState } from "react";

export interface TitleText {
  text: string;
  isOriginalTitle: boolean;
}

export interface PrimaryImage {
  url: string;
}

export interface Entity {
  primaryImage?: PrimaryImage;
  titleText: TitleText;
}

export interface Node {
  entity: Entity;
}

export interface Edge {
  node: Node;
}

export function useFilterMovies() {
  const [results, setResults] = useState<Edge[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<null | string>(null);

  const filterMovies = async (genre: string) => {
    if (!genre) return;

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
        genre
      )}/`;
      const response = await fetch(url, options);
      const result = await response.json();
      const data = result?.results || [];
      setResults(data);
      console.log("Search results:", data);
    } catch (err) {
      setError("Failed to fetch movies");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return { results, filterMovies, loading, error };
}