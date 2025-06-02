/*
  ProfilePage.tsx
    - MovieList (for favorites, only renders if there is anything to render)

  Shows the profiles of users. One can only get to the settings if there is no uid,
  which means that we are on another users page (we came from clicking on a review).

*/

import { useEffect, useState } from "react";
import { ref, onValue } from "firebase/database";
import { db } from "../../backend/firebase";
import { useAuth } from "../../backend/authContext";
import { useNavigate, useParams } from "react-router-dom";
import MovieList from "../components/MovieList";
import { SearchResult } from "../hooks/useMovieSearch";
import { getUserFavorites } from "../../backend/db_services";
import { useFindById } from "../hooks/useFindById";

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { findById } = useFindById();

  const { uid } = useParams<{ uid?: string }>();

  const [profile, setProfile] = useState<{
    email: string;
    username: string;
  } | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [favoriteMovies, setFavoriteMovies] = useState<SearchResult[]>([]);

  useEffect(() => {
    if (uid) {
      const userRef = ref(db, `users/${uid}`);
      const unsub = onValue(userRef, (snap) => {
        const data = snap.val();
        if (data) {
          setProfile({ email: data.email, username: data.username });
          if (data.photoBase64) setPhotoBase64(data.photoBase64);
        }
      });

      return () => unsub();
    } else {
      if (!user) return;

      const userRef = ref(db, `users/${user.uid}`);
      const unsub = onValue(userRef, (snap) => {
        const data = snap.val();
        if (data) {
          setProfile({ email: data.email, username: data.username });
          if (data.photoBase64) setPhotoBase64(data.photoBase64);
        }
      });

      return () => unsub();
    }
  }, [user, uid]);

  useEffect(() => {
    const fetchFavorites = async () => {
      if (!user) return;
      const ids = await getUserFavorites(uid);
      const results: SearchResult[] = [];
      for (const id of ids) {
        try {
          const movie = await findById(id);
          results.push(movie);
        } catch (err) {
          console.error(`Failed to fetch movie with id ${id}`, err);
        }
      }
      setFavoriteMovies(results);
    };

    fetchFavorites();
  }, [user, findById, uid]);

  if (!user || !profile) return <div>Loading profile…</div>;

  return (
    <div className="flex flex-col items-center w-full h-full bg-gray-800 p-6">
      <div className="w-full max-w-4xl bg-[#008001] p-10 rounded-2xl shadow-lg">
        {photoBase64 && (
          <div className="flex justify-center mb-6">
            <img
              src={photoBase64}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-2 border-white"
            />
          </div>
        )}
        <p>
          <strong>Name: </strong>
          {profile.username}
        </p>
        <p>
          <strong>Email:</strong> {profile.email}
        </p>
        <div className="mt-8 flex justify-center">
          {!uid ? (
            <>
              <button
                onClick={() => navigate("/settings")}
                className="px-6 py-2 bg-white text-black rounded hover:bg-gray-200 transition"
              >
                Edit Profile
              </button>
            </>
          ) : (
            <></>
          )}
        </div>
      </div>

      {favoriteMovies.length > 0 && (
        <div className="w-full mt-10">
          <h2 className="text-2xl font-bold mb-4">Favorite Movies</h2>
          <MovieList results={favoriteMovies} />
        </div>
      )}
    </div>
  );
}
