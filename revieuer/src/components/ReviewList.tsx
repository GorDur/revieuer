import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getReviews, voteOnReview } from "../../backend/db_services";

const ReviewList: React.FC = () => {
  const { id } = useParams<{ id?: string }>();
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    if (id) {
      getReviews(id, setReviews);
    }
  }, [id]);

  return (
    <div className="p-6">
      <h2>Reviews</h2>
      {reviews.length > 0 ? (
        reviews.map((review, index) => (
          <div className="text-white bg-slate-900 p-3 rounded" key={index}>
            <p>
              {review.email}: {review.review}
            </p>
          </div>
        ))
      ) : (
        <p>No reviews found.</p>
      )}
    </div>
  );
};

export default ReviewList;
