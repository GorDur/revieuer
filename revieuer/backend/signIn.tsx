import React, { useState } from 'react';
// import { NavLink, useNavigate } from 'react-router-dom';
import { signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';

// export default function Login() {
  type Props = { onSuccess?: () => void };
  const Login: React.FC<Props> = ({ onSuccess }) => {

  // const navigate = useNavigate();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [error,    setError]    = useState<string | null>(null);

  const onLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const cred = await signInWithEmailAndPassword(auth, email, password);
      console.log('Logged in:', cred.user.uid);
      // navigate('/home');
      onSuccess?.();
    } catch (err: any) {
      let message = "An error occurred. Please try again.";
      switch (err.code) {
        case "auth/invalid-credential":
        case "auth/user-not-found":
        case "auth/wrong-password":
          message = "Incorrect email or password.";
          break;
        case "auth/invalid-email":
          message = "The email address is invalid.";
          break;
        default:
          message = err.message;
      }
  setError(message);
}
  };

  return (
    <form onSubmit={onLogin} className="space-y-4"> 
        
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
        <div className="flex flex-col mb-2">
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
        <button
          type="submit"
          className="w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition mb-2"
        >
          Log In
        </button>
        {error && (
          <p className="bg-red-600 !text-red-600 px-4 py-2 rounded font-medium">
            {error}
          </p>
        )}
    </form>
  );
}

export default Login;