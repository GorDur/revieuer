import React, { useEffect, useState } from 'react';
import { ref, onValue } from 'firebase/database';
import { db } from '../../backend/firebase';
import { useAuth } from '../../backend/authContext.tsx';
import { useNavigate } from 'react-router-dom';

export default function ProfilePage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  // Local state for profile data
  const [profile, setProfile] = useState<{ email: string; username: string } | null>(null);
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);

  useEffect(() => {
    if (!user) return;
    const userRef = ref(db, `users/${user.uid}`);
    const unsub = onValue(userRef, snap => {
      const data = snap.val();
      if (data) {
        setProfile({ email: data.email, username: data.username });
        if (data.photoBase64) setPhotoBase64(data.photoBase64);
      }
    });
    return () => unsub();
  }, [user]);

  // If not loaded yet, or not signed in, don’t render
  if (!user || !profile) return <div>Loading profile…</div>;

  return (
    <div className="flex justify-center items-center w-screen h-screen bg-gray">
      <div className="w-full max-w-4xl bg-[#008001] p-10 rounded-2xl shadow-lg">
        <h1 className="text-3xl font-bold mb-8 text-center">Your Profile</h1>
        {photoBase64 && (
          <div className="flex justify-center mb-6">
            <img
              src={photoBase64}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover border-2 border-white"
            />
          </div>
        )}
        <p><strong>Name: </strong>{profile.username}</p>
        <p><strong>Email:</strong> {profile.email}</p>
        <div className="mt-8 flex justify-center">
        <button
          onClick={() => navigate('/settings')}
          className="px-6 py-2 bg-white text-black rounded hover:bg-gray-200 transition"
        >
          Edit Profile
        </button>
      </div>
      </div>
    </div>
  );
}