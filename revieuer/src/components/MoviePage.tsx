import React, { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useFindById } from "../hooks/useFindById";

const MoviePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { result, findById, loading, error } = useFindById();
  const navigate = useNavigate();

  useEffect(() => {
    if (id) {
      findById(id);
    }
  }, [id]);

  if (loading) return <p>Loading movie...</p>;
  if (error) return <p>Error loading movie</p>;
  if (!result) return <p>No movie found</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <button
        onClick={() => navigate(-1)}
        className="mb-4 px-4 py-2 bg-green-700 hover:bg-green-400 rounded"
      >
        ← Back
      </button>

      <h1 className="text-2xl font-bold mb-2">{result.title}</h1>
      <img
        src={result.image_url}
        alt={result.title}
        className="w-full max-w-sm mb-4"
      />
      <p className="text-gray-700">{result.plot}</p>
      {/* Add more fields as desired */}
    </div>
  );
};

export default MoviePage;
