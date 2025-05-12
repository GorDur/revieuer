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
    <form onSubmit={onLogin}>
      <h1>Login</h1>
      {error && <p className="error">{error}</p>}
      <input 
        type="email" 
        onChange={e => setEmail(e.target.value)} 
        placeholder="Email" required 
      />
      <input 
        type="password" 
        onChange={e => setPassword(e.target.value)} 
        placeholder="Password" required 
      />
      <button type="submit">Log In</button>
    </form>
  );
}

export default Login;