import { ref, set, onValue, runTransaction, update } from "firebase/database";
import { auth, db } from "./firebase";

// Usage
// import { writeUserData, addReview, getReviews, voteOnReview } from './db_services';

export function writeUserData(name: string) {
  const user = auth.currentUser;
  if (!user) {
    console.error("Must be signed in to write user data");
    return;
  }

  set(ref(db, `users/${user.uid}`), {
    email: user.email,
    username: name,
  });
}

export function addReview(imdb_id: string, reviewText: string) {
  const user = auth.currentUser;
  if (!user) throw new Error("Not signed in");

  const reviewRef = ref(db, `movies/${imdb_id}/reviews/${user.uid}`);
  set(reviewRef, {
    review: reviewText,
    email: user.email,
    votes: 0,
    voted_users: {},
  });
}

export function getReviews(imdb_id: string, callback: (data: any[]) => void) {
  const reviewsRef = ref(db, `movies/${imdb_id}/reviews/`);
  onValue(reviewsRef, (snap) => {
    const data = snap.val();
    console.log(data ? data : "No reviews found");
    callback(data ? Object.values(data) : []);
  });
}

/**
 * Cast a one-time +1 or -1 vote on a review.
 * Aborts (no change) if the user already voted.
 */
export async function voteOnReview(
  imdb_id: string,
  reviewerUid: string,
  delta: 1 | -1
) {
  const voter = auth.currentUser;
  if (!voter) {
    throw new Error("Must be signed in to vote");
  }
  if (delta !== 1 && delta !== -1) {
    throw new Error("Vote must be +1 or -1");
  }

  const reviewRef = ref(db, `movies/${imdb_id}/reviews/${reviewerUid}`);

  await runTransaction(reviewRef, (current) => {
    if (!current) {
      // No such review
      return;
    }
    // Ensure voted_users map exists
    if (
      typeof current.voted_users !== "object" ||
      current.voted_users === null
    ) {
      current.voted_users = {};
    }
    // If they've already voted, abort
    if (voter.uid in current.voted_users) {
      return; // returning undefined tells RTDB to cancel the transaction
    }
    // Apply the new vote
    current.votes = (current.votes || 0) + delta;
    current.voted_users[voter.uid] = delta;
    return current;
  });
}
