/*
  MovieThumbnail.tsx
    - ImageWithFallback

  Renders the components for MovieList (used in MovieView and ProfilePage).
  Each thumbnail gets the imdb id and title from the search result and makes
  an api request to get the image link.
  When clicked, goes to MoviePage for that specific movie using the imdb id
  in the url.
*/

import React, { useEffect, memo } from "react";
import { useFindById } from "../hooks/useFindById";
import { Link } from "react-router-dom";
import {
  THUMBNAIL_WIDTH,
  THUMBNAIL_HEIGHT,
  IMAGE_HEIGHT,
} from "../assets/constants";
import { ImageWithFallback } from "./ImageWithFallback";

interface MovieThumbnailProps {
  id: string;
  title: string;
}

const MovieThumbnail: React.FC<MovieThumbnailProps> = memo(({ id, title }) => {
  const { result, findById, loading, error } = useFindById();

  useEffect(() => {
    findById(id);
  }, [id, findById]);

  const imageUrl = result?.image_url;
  const fallbackUrl =
    "https://fakeimg.deblan.org/150x220/aaa/fff&text=No+image";

  return (
    <Link to={`/${id}`}>
      <div
        className="rounded-xl overflow-hidden shadow-md bg-white hover:border border-gray-100 transition"
        style={{ width: THUMBNAIL_WIDTH, height: THUMBNAIL_HEIGHT }}
      >
        <ImageWithFallback
          imageUrl2={imageUrl}
          fallbackUrl={fallbackUrl}
          title2={title}
          height={IMAGE_HEIGHT}
        />
        <div className="p-2 flex-grow flex flex-col justify-between">
          <h3 className="text-base font-semibold text-black whitespace-nowrap overflow-hidden text-ellipsis w-full">
            {title || "No title"}
          </h3>
          {loading && <p className="text-sm text-gray-500">Loading...</p>}
          {error && <p className="text-sm text-red-500">Error</p>}
          {result && !loading && (
            <p className="text-sm text-gray-700">
              IMDb rating: {result.rating} ⭐{" "}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
});

export default MovieThumbnail;
