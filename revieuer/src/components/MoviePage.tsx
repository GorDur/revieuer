/*
  MoviePage.tsx
    - WriteReview
    - ReviewList

  Renders the page for a single movie and shows the data retrieved from
  the api. Here users can also write and vote on reviews.
  If the data of the movie is already stored in local storage, then
  we call findById with data and it does not make any unnecessary api
  calls.
*/

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFindById } from "../hooks/useFindById";
import ReviewList from "./ReviewList";
import WriteReview from "./WriteReview";
import {
  addToUserFavorites,
  removeFromUserFavorites,
  getUserFavorites,
} from "../../backend/db_services";
import { useAuth } from "../../backend/authContext";

const MoviePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { result, findById, loading, error } = useFindById();
  const navigate = useNavigate();
  const { user, loading: userLoading } = useAuth();
  const [favorite, setFavorite] = useState<boolean>(false);
  const [failFav, setFailFav] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const loadMovieAndFavorites = async () => {
      if (!id) return;

      const cachedMovie = sessionStorage.getItem(`movie_${id}`);
      if (cachedMovie) {
        // If we have cache, use it
        findById(id, JSON.parse(cachedMovie));
      } else {
        const data = await findById(id);
        sessionStorage.setItem(`movie_${id}`, JSON.stringify(data));
      }

      if (user) {
        const favorites = await getUserFavorites();
        if (favorites.includes(id)) {
          setFavorite(true);
        }
      }
    };

    loadMovieAndFavorites();
  }, [id, user, findById]);

  const handleAddToFavorites = async () => {
    try {
      if (favorite) {
        setFavorite(false);
        await removeFromUserFavorites(id!);
      } else {
        await addToUserFavorites(id!);
        setFavorite(true);
        setFailFav(false);
        setErrorMessage("");
      }
    } catch (err: any) {
      setFailFav(true);
      setErrorMessage(err.message || "You can only have max 30 favorites.");
      // alert(err.message || "You can only have max 30 favorites.");
    }
  };

  if (loading) return <p>Loading movie...</p>;
  if (error) return <p>Error loading movie</p>;
  if (!result) return <p>No movie found</p>;

  return (
    <div className="min-h-screen w-full p-6">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 px-4 py-2 text-white bg-green-600 hover:bg-green-500 rounded transition duration-300"
      >
        ← Back
      </button>

      <div className="bg-gray-800 max-w-4xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
        <img
          src={result.image_url}
          alt={result.title}
          className="w-full h-auto rounded-lg shadow-md"
          onError={(e) =>
            (e.currentTarget.src =
              "https://fakeimg.deblan.org/150x220/aaa/fff&text=No+image")
          }
        />
        <div className="flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">
              {result.title}
            </h1>
            <p>{result.year}</p>
            <p className="text-gray-400 mb-4">{result.description}</p>
            <p className="text-gray-400 mb-4">
              IMDb rating: {result.rating}⭐️
            </p>
            {result.gen?.length > 0 && (
              <div className="flex gap-2 mb-4 flex-wrap">
                {result.gen.map((genre) => (
                  <span
                    key={genre.id}
                    className="bg-gray-700 text-gray-300 text-sm px-3 py-1 rounded-full"
                  >
                    {genre.genre}
                  </span>
                ))}
              </div>
            )}
          </div>
          <div className="">
            <button
              onClick={() =>
                result.trailer && window.open(result.trailer, "_blank")
              }
              className="px-4 py-2 mt-auto mr-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition duration-300"
            >
              Watch Trailer
            </button>
            <button
              onClick={handleAddToFavorites}
              className="px-4 py-2 mt-auto ml-2 bg-blue-600 hover:bg-blue-500 text-white rounded transition duration-300"
            >
              {favorite ? "Remove favorite" : "Add to favorites"}
            </button>
            {failFav ? (
              <>
                <p className="text-red-500">{errorMessage}</p>
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
      <div className="bg-gray-800">
        <WriteReview />
        <ReviewList />
      </div>
    </div>
  );
};

export default MoviePage;
