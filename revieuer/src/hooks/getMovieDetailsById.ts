/*
  Utility function that is similar to findById in useFindById,
  but not a 'hook', so is easier to use in some cases.
*/

import { Movie } from "./useFindById";

export async function getMovieDetailsById(imdbId: string): Promise<Movie> {
  const options = {
    method: "GET",
    headers: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": import.meta.env.VITE_RAPIDAPI_HOST1,
    },
  };

  const url = `https://moviesminidatabase.p.rapidapi.com/movie/id/${encodeURIComponent(
    imdbId
  )}/`;
  const response = await fetch(url, options);
  const result1 = await response.json();
  const movieData = result1?.results ?? null;

  return movieData;
}
