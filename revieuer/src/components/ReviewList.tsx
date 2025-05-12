import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReviews, voteOnReview } from "../../backend/db_services";

const ReviewList: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [reviews, setReviews] = useState<Record<string, any>>({});

  useEffect(() => {
    if (id) {
      getReviews(id, setReviews);
    }
  }, [id]);

  const handleVote = (user_id: string, vote: 1 | -1) => {
    voteOnReview(id!, user_id, vote)
      .then(() => {
        setReviews((prevReviews) => ({
          ...prevReviews,
          [user_id]: {
            ...prevReviews[user_id],
            votes:
              vote === 1
                ? prevReviews[user_id].votes + 1
                : prevReviews[user_id].votes - 1,
          },
        }));
      })
      .catch((err) => console.error("Failed to vote:", err));
  };

  return (
    <div className="p-6">
      <h2>Reviews</h2>
      {Object.entries(reviews).length > 0 ? (
        Object.entries(reviews).map(([user_id, review]) => (
          <div
            className="text-white bg-slate-900 p-3 rounded mb-3"
            key={user_id}
          >
            <p>
              {review.email}: {review.review}
            </p>
            <div className="flex items-center mt-1">
              <button
                className="text-sm bg-gray-900"
                onClick={() => handleVote(user_id, 1)}
              >
                👍
              </button>
              <button
                className="text-sm bg-gray-900"
                onClick={() => handleVote(user_id, -1)}
              >
                👎
              </button>
              <span>Votes: {review.votes}</span>
            </div>
          </div>
        ))
      ) : (
        <p>No reviews found.</p>
      )}
    </div>
  );
};

export default ReviewList;
