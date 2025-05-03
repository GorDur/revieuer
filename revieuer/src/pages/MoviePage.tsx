import React, { useEffect } from "react";
import { useParams } from "react-router-dom";
import { useFindById } from "../hooks/useFindById";

const MoviePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { result, findById, loading, error } = useFindById();

  useEffect(() => {
    if (id) {
      findById(id);
    }
  }, [id]);

  if (loading) return <p>Loading movie...</p>;
  if (error) return <p>Error loading movie</p>;
  if (!result) return <p>No movie found</p>;

  console.log(result);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">{result.title}</h1>
      <img src={result.image_url} alt={result.title} />
      <p>{result.description}</p>
      <a href={result.trailer}>Trailer</a>
      {/* Add more fields as needed */}
    </div>
  );
};

export default MoviePage;
