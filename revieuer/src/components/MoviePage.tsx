import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFindById } from "../hooks/useFindById";
import ReviewList from "./ReviewList";
import WriteReview from "./WriteReview";

const MoviePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { result, findById, loading, error } = useFindById();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      const cachedMovie = sessionStorage.getItem(`movie_${id}`);
      if (cachedMovie) {
        findById(id, JSON.parse(cachedMovie));
      } else {
        findById(id).then((data) => {
          sessionStorage.setItem(`movie_${id}`, JSON.stringify(data));
        });
      }
    }
  }, [id]);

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
          <button
            onClick={() =>
              result.trailer && window.open(result.trailer, "_blank")
            }
            className="px-4 py-2 mt-auto bg-blue-600 hover:bg-blue-500 text-white rounded transition duration-300"
          >
            Watch Trailer
          </button>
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
