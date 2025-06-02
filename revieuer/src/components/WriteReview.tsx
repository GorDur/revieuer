/*
  WriteReview.tsx

  A text area with a submit button that lets users write and submitted
  a review which is stored in the database.
*/

import React, { useState } from "react";
import { addReview } from "../../backend/db_services";
import { useParams } from "react-router-dom";

const WriteReview: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [reviewText, setReviewText] = useState<string>("");
  const [failedReview, setFailedReview] = useState<boolean>(false);
  const [written, setWritten] = useState<boolean>(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!reviewText.trim()) {
      //alert("Review cannot be empty");
      return;
    }
    setWritten(true);

    try {
      addReview(id!, reviewText);
      // alert("Review submitted successfully!");
      setReviewText("");
      setFailedReview(false);
    } catch (error) {
      console.error("Error submitting review:", error);
      // alert("Failed to submit review. Try again.");
      setFailedReview(true);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 space-x-2">
      <div className="p-6">
        <textarea
          name="review"
          id="review"
          placeholder="Write your review here..."
          value={reviewText}
          onChange={(e) => setReviewText(e.target.value)}
          className="w-full p-2 border-none rounded-md"
          rows={5}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
        >
          Submit Review
        </button>
        {written ? (
          failedReview ? (
            <>
              <p className="text-red-600">
                Failed to submit review. Are you logged in?
              </p>
            </>
          ) : (
            <>
              <p className="text-white">Review submitted successfully!</p>
            </>
          )
        ) : (
          <></>
        )}
      </div>
    </form>
  );
};

export default WriteReview;
