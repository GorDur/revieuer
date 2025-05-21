import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "./firebase";
import { writeUserData } from "./db_services";

type Props = { onSuccess?: () => void };
const Signup: React.FC<Props> = ({ onSuccess }) => {
  // const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      console.log("Signed up:", cred.user!.uid);
      await writeUserData(fullName);
      // navigate('/login');
      onSuccess?.();
    } catch (err: any) {
      let message = "An error occurred. Please try again.";
      switch (err.code) {
        case "auth/email-already-in-use":
          message = "This email is already in use.";
          break;
        case "auth/invalid-email":
          message = "Invalid email format.";
          break;
        case "auth/weak-password":
          message = "Password should be at least 6 characters.";
          break;
        default:
          message = err.message;
      }
      setError(message);
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      
      <div className="flex flex-col">
        <label className="text-white mb-2">Full Name</label>
        <input
          className="p-2 rounded"
          type="text"
          placeholder="Your full name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
          required
        />
      </div>

      {/* Email Field */}
      <div className="flex flex-col">
        <label className="text-white mb-2">Email</label>
        <input
          className="p-2 rounded"
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      {/* Password Field */}
      <div className="flex flex-col">
        <label className="text-white mb-2">Password</label>
        <input
          className="p-2 rounded"
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      {/* Confirm Password Field */}
      <div className="flex flex-col mb-2  ">
        <label className="text-white mb-2">Confirm Password</label>
        <input
          className="p-2 rounded"
          type="password"
          placeholder="Re-enter password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition mb-2"
      >
        Sign Up
      </button>
      {error && (
        <div className="bg-red-600 !text-red-600 px-4 py-2 rounded font-medium">
          {error}
        </div>
      )}
    </form>
  );
};

export default Signup;
