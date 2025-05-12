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

  useEffect(() => {
    if (!user) return;
    const userRef = ref(db, `users/${user.uid}`);
    const unsub = onValue(userRef, snap => {
      const data = snap.val();
      if (data) setProfile({ email: data.email, username: data.username });
    });
    return () => unsub();
  }, [user]);

  // If not loaded yet, or not signed in, don’t render
  if (!user || !profile) return <div>Loading profile…</div>;

  return (
    <div style={{ maxWidth: 600, margin: 'auto', padding: 20 }}>
      <h1>Your Profile</h1>
      <p><strong>Name: </strong>{profile.username}</p>
      <p><strong>Email:</strong> {profile.email}</p>
      <button onClick={() => navigate('/')}>Back to Home</button>
    </div>
  );
}