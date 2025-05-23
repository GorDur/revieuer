import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReviews, voteOnReview } from "../../backend/db_services";
import { auth } from "../../backend/firebase";

const ReviewList: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [reviews, setReviews] = useState<Record<string, any>>({});
  const currentUid = auth.currentUser?.uid;

  useEffect(() => {
    if (id) {
      getReviews(id, setReviews);
    }
  }, [id]);

  const handleVote = (user_id: string, vote: 1 | -1) => {
    voteOnReview(id!, user_id, vote)
    .then(() => {
      getReviews(id!, setReviews); // re-fetch to get actual result from Firebase
    })
    .catch((err) => console.error("Failed to vote:", err));
  };

  return (
    <div className="p-6">
      <h2>Reviews</h2>
      {Object.entries(reviews).length > 0 ? (
        Object.entries(reviews).map(([user_id, review]) => {
          const currentUid = auth.currentUser?.uid;
          const alreadyVoted = !!(currentUid && review.voted_users?.[currentUid] !== undefined);
          const isAuthor = !!(currentUid && user_id === currentUid);

          return (
            <div key={user_id} className="text-white bg-slate-900 p-3 rounded mb-3">
              <p>{review.email}: {review.review}</p>
              <div className="flex items-center mt-1">
                {currentUid ? (
                  <>
                    <button
                      className="text-sm bg-gray-900 disabled:opacity-50"
                      onClick={() => handleVote(user_id, 1)}
                      disabled={alreadyVoted || isAuthor}
                    >
                      👍
                    </button>
                    <button
                      className="text-sm bg-gray-900 disabled:opacity-50 ml-2"
                      onClick={() => handleVote(user_id, -1)}
                      disabled={alreadyVoted || isAuthor}
                    >
                      👎
                    </button>
                  </>
                ) : (
                  <p className="text-xs text-gray-400">Log in to vote</p>
                )}
                <span className="ml-4">Votes: {review.votes || 0}</span>
              </div>

              {isAuthor && (
                <p className="text-xs text-gray-400 mt-1">You wrote this review.</p>
              )}
              {alreadyVoted && !isAuthor && (
                <p className="text-xs text-gray-400 mt-1">You already voted.</p>
              )}
            </div>
          );
        })
      ) : (
        <p>No reviews found.</p>
      )}
    </div>
  );
};

export default ReviewList;
