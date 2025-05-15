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
      setError(err.message);
    }
  };

  return (
    <form onSubmit={onLogin} className="space-y-4"> 
    {/* måste fixa bättre felmeddelanden för user. ska fxa det även i sign up */}
        {/* {error && <p className="error">{error}</p>} */} 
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
        <button
          type="submit"
          className="mt-auto w-full py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
        >
          Log In
        </button>
    </form>
  );
}

export default Login;