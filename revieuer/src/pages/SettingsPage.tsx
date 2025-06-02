/*
  SettingsPage.tsx

  Here can users update their names, profile images and password.
*/

import React, { useState, useEffect } from "react";
import { useAuth } from "../../backend/authContext.tsx";
import { ref, update, onValue } from "firebase/database";
import { db } from "../../backend/firebase";
import { useNavigate } from "react-router-dom";
import {
  updatePassword,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";

export default function SettingsPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [photoBase64, setPhotoBase64] = useState<string | null>(null);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (!user) return;
    const userRef = ref(db, `users/${user.uid}`);
    const unsub = onValue(userRef, (snap) => {
      const data = snap.val();
      if (data) {
        setUsername(data.username || "");
        if (data.photoBase64) setPhotoBase64(data.photoBase64);
      }
    });
    return () => unsub();
  }, [user]);

  const handleSaveName = async () => {
    if (!user || !username.trim()) return;
    try {
      await update(ref(db, `users/${user.uid}`), { username });
      setSuccess("Name updated.");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Failed to update name.");
      setSuccess("");
    }
  };

  const handleChangePassword = async () => {
    if (!user || !currentPassword || !newPassword) return;
    try {
      const credential = EmailAuthProvider.credential(
        user.email!,
        currentPassword
      );
      await reauthenticateWithCredential(user, credential);
      await updatePassword(user, newPassword);
      setSuccess("Password changed successfully.");
      setError("");
      setNewPassword("");
      setCurrentPassword("");
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to change password.");
      setSuccess("");
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;
    const reader = new FileReader();
    reader.onloadend = async () => {
      const base64 = reader.result as string;
      try {
        await update(ref(db, `users/${user.uid}`), { photoBase64: base64 });
        setPhotoBase64(base64);
        setSuccess("Profile picture updated.");
        setError("");
      } catch (err) {
        console.error(err);
        setError("Failed to update image.");
        setSuccess("");
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex justify-center items-start w-full min-h-screen px-4 overflow-x-hidden mt-6">
      <div className="w-full max-w-2xl bg-[#008001] p-6 rounded-xl shadow-md overflow-x-hidden">
        {success && (
          <div className="bg-green-100 text-green-700 px-4 py-2 rounded mb-4">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-100 text-red-700 px-4 py-2 rounded mb-4">
            {error}
          </div>
        )}

        <h1 className="text-2xl font-bold mb-6 text-center">
          Account Settings
        </h1>

        {/* Profile Picture */}
        {photoBase64 && (
          <div className="flex justify-center mb-4">
            <img
              src={photoBase64}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border"
            />
          </div>
        )}
        <div className="mb-6">
          <label className="block font-semibold mb-1">
            Change Profile Picture
          </label>
          <input type="file" accept="image/*" onChange={handleImageUpload} />
        </div>

        {/* Name */}
        <div className="mb-6">
          <label className="block font-semibold mb-1">Change Name</label>
          <input
            type="text"
            className="w-full p-2 border rounded"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button
            onClick={handleSaveName}
            className="mt-2 px-4 py-2 bg-[#AA08C0] text-white rounded hover:bg-[#770CF3]"
          >
            Update Name
          </button>
        </div>

        {/* Password */}
        <div className="mb-6">
          <label className="block font-semibold mb-1">Current Password</label>
          <input
            type="password"
            className="w-full p-2 border rounded mb-2"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
          />

          <label className="block font-semibold mb-1">New Password</label>
          <input
            type="password"
            className="w-full p-2 border rounded"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
          />
          <button
            onClick={handleChangePassword}
            className="mt-2 px-4 py-2 bg-[#AA08C0] text-white rounded hover:bg-[#770CF3]"
          >
            Change Password
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={() => navigate("/profile")}
            className="px-6 py-2 bg-white text-black rounded hover:bg-gray-200 transition"
          >
            Back to Profile
          </button>
        </div>
      </div>
    </div>
  );
}
