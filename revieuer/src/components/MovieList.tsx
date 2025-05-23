import React from "react";
import MovieThumbnail from "./MovieThumbnail";
import { SearchResult } from "../hooks/useMovieSearch";

type MovieListProps = {
  results: SearchResult[];
};

const MovieList: React.FC<MovieListProps> = ({ results }) => {
  return (
    <div className="min-h-screen w-full px-4">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 max-w-screen-2xl mx-auto">
        {results.map((movie) => (
          <MovieThumbnail
            key={movie.imdb_id}
            id={movie.imdb_id}
            title={movie.title}
          />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
