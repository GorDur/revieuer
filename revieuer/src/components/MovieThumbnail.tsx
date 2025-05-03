// MovieThumbnail.tsx
import React, { useEffect } from "react";
import { useFindById } from "../hooks/useFindById";

interface MovieThumbnailProps {
  id: string;
  title: string; // we can show the title immediately, while details load
}

const MovieThumbnail: React.FC<MovieThumbnailProps> = ({ id, title }) => {
  const { result, findById, loading, error } = useFindById();

  useEffect(() => {
    findById(id);
  }, [id]);

  const imageUrl =
    result?.image_url || "https://via.placeholder.com/150x220?text=No+Image";

  return (
    <div className="rounded-xl overflow-hidden shadow-md bg-white hover:scale-105 transition w-48">
      <img
        src={imageUrl}
        alt={title}
        className="w-full h-60 object-cover"
      />
      <div className="p-2">
        <h3 className="text-base font-semibold truncate">{title}</h3>
        {loading && <p className="text-sm text-gray-500">Loading...</p>}
        {error && <p className="text-sm text-red-500">Error</p>}
        {result && !loading && (
          <p className="text-sm text-gray-700">⭐ {result.rating}</p>
        )}
      </div>
    </div>
  );
};

export default MovieThumbnail;
