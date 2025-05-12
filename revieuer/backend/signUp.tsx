import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase';
import { writeUserData } from './db_services';

type Props = { onSuccess?: () => void };
const Signup: React.FC<Props> = ({ onSuccess }) => {
  // const navigate = useNavigate();
  const [email,    setEmail]    = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullName,        setFullName]        = useState('');
  const [error,    setError]    = useState<string | null>(null);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    try {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      console.log('Signed up:', cred.user!.uid);
      await writeUserData(fullName);
      // navigate('/login');
      onSuccess?.();
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={onSubmit}>
      <h1>Sign Up</h1>
      {error && <p className="error">{error}</p>}
      <label>
        Full Name
        <input
          type="text"
          value={fullName}
          onChange={e => setFullName(e.target.value)}
          placeholder="Your full name"
          required
        />
      </label>
      <label>
        Email
        <input 
        type="email" 
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Email" required 
        />
      </label>
      <label>
        Password
        <input 
          type="password" 
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="Password" required 
        />
      </label>
      <label>
        Confirm Password
        <input 
          type="password" 
          value={confirmPassword}
          onChange={e => setConfirmPassword(e.target.value)}
          placeholder="Re-enter password" required 
        />
      </label>
      <button type="submit">Sign Up</button>
    </form>
  );
}

export default Signup;