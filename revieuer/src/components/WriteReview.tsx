import React, { useState } from "react";
import { addReview } from "../../backend/db_services";
import { useParams } from "react-router-dom";

const WriteReview: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [reviewText, setReviewText] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!reviewText.trim()) {
      alert("Review cannot be empty");
      return;
    }

    try {
      addReview(id!, reviewText);
      alert("Review submitted successfully!");
      setReviewText("");
    } catch (error) {
      console.error("Error submitting review:", error);
      alert("Failed to submit review. Try again.");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        name="review"
        id="review"
        placeholder="Write your review here..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        className="w-full p-2 border rounded-md"
        rows={5}
      />
      <button
        type="submit"
        className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
      >
        Submit Review
      </button>
    </form>
  );
};

export default WriteReview;
