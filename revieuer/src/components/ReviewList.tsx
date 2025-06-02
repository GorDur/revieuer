/*
  ReviewList.tsx

  Renders reviews coming from the database based on a specific imdb id.
  For each review, you can: click on the name of the reviewer to go to their
  profile page, or upvote or downvote the review by pressing the thumbs up
  or thumbs down buttons, respectively.
  The reviews are rendered in score order, highest first.
  For each review we also check if:
    - the user is not logged in -> not allowed to vote (buttons disabled)
    - the user has written a review -> not allowed to vote on that reviews
    - the user has already voted -> not allowed to vote on the same review again
*/

import React, { useEffect, useState, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { getReviews, voteOnReview } from "../../backend/db_services";
import { auth } from "../../backend/firebase";
import { ref, get } from "firebase/database";
import { db } from "../../backend/firebase";

const ReviewList: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [reviews, setReviews] = useState<Record<string, any>>({});
  const [userProfiles, setUserProfiles] = useState<
    Record<string, { username: string; photoBase64?: string }>
  >({});
  const requestedProfiles = useRef<Set<string>>(new Set());

  useEffect(() => {
    if (!id) return;

    getReviews(id, (data) => {
      setReviews(data);

      Object.keys(data).forEach((userId) => {
        if (requestedProfiles.current.has(userId)) return;
        requestedProfiles.current.add(userId);

        get(ref(db, `users/${userId}`))
          .then((snap) => {
            const profile = snap.val();
            if (profile) {
              setUserProfiles((prev) => ({
                ...prev,
                [userId]: {
                  username: profile.username,
                  photoBase64: profile.photoBase64,
                },
              }));
            }
          })
          .catch(console.error);
      });
    });
  }, [id]);

  const handleVote = (user_id: string, vote: 1 | -1) => {
    voteOnReview(id!, user_id, vote)
      .then(() => {
        getReviews(id!, setReviews); // re-fetch to get actual result from Firebase
      })
      .catch((err) => console.error("Failed to vote:", err));
  };

  const renderReviewName = (profile) => {
    return (
      <div className="flex items-center gap-3 mb-2">
        {profile?.photoBase64 && (
          <img
            src={profile.photoBase64}
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover border"
          />
        )}
        <span className="font-semibold">
          {profile?.username || "Unknown User"}
        </span>
      </div>
    );
  };

  return (
    <div className="p-6">
      <h2>Reviews</h2>
      {Object.entries(reviews).length > 0 ? (
        Object.entries(reviews)
          .sort(([, a], [, b]) => (b.votes || 0) - (a.votes || 0))
          .map(([user_id, review]) => {
            const currentUid = auth.currentUser?.uid;
            const alreadyVoted = !!(
              currentUid && review.voted_users?.[currentUid] !== undefined
            );
            const isAuthor = !!(currentUid && user_id === currentUid);
            const profile = userProfiles[user_id];

            return (
              <div
                key={user_id}
                className="text-white bg-slate-900 p-3 rounded mb-3"
              >
                {currentUid ? (
                  <Link to={`/profile/${user_id}`}>
                    {renderReviewName(profile)}
                  </Link>
                ) : (
                  renderReviewName(profile)
                )}
                <p className="text-sm">{review.review}</p>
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
                  <span className="ml-4">Score: {review.votes || 0}</span>
                </div>

                {isAuthor && (
                  <p className="text-xs text-gray-400 mt-1">
                    You wrote this review.
                  </p>
                )}
                {alreadyVoted && !isAuthor && (
                  <p className="text-xs text-gray-400 mt-1">
                    You already voted.
                  </p>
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
