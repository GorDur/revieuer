import React from "react";
import MovieThumbnail from "../components/MovieThumbnail";
import { SearchResult } from "../hooks/useMovieSearch";

type MovieListProps = {
  results: SearchResult[];
};

const MovieList: React.FC<MovieListProps> = ({ results }) => {
  console.log("Rendering thumbnails for:", results);

  return (
    <div className="min-h-screen max-w">
      <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-x-8 gap-y-6 bg-gray-10">
        {results.map((movie) => (
          <MovieThumbnail key={movie.imdb_id} id={movie.imdb_id} title={movie.title} />
        ))}
      </div>
    </div>
  );
};

export default MovieList;
