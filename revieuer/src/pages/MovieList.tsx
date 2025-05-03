import React from "react";
import MovieThumbnail from "../components/MovieThumbnail";
import { SearchResult } from "../hooks/useMovieSearch";

type MovieListProps = {
  results: SearchResult[];
};

const MovieList: React.FC<MovieListProps> = ({ results }) => {
  console.log("Rendering thumbnails for:", results);

  return (
    <div className="p-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 flex-1 bg-gray-100">
      {results.map((movie) => (
        <MovieThumbnail key={movie.id} id={movie.id} title={movie.title} />
      ))}
    </div>
  );
};

export default MovieList;
