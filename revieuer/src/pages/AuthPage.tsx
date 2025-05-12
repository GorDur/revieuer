// src/pages/AuthPage.tsx
import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Login                from '../../backend/signIn';
import Signup               from '../../backend/signUp';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  // grab where we came from (default to “/”)
  const location = useLocation();
  const navigate = useNavigate();
  const from = (location.state as any)?.from || '/';

  // callback to hand down to your forms
  const handleSuccess = () => {
    navigate(from, { replace: true });
  };

  return (
    <div style={{ maxWidth: 400, margin: 'auto', padding: 20 }}>
      <h1 style={{ textAlign: 'center' }}>
        {isLogin ? 'Log In' : 'Sign Up'}
      </h1>

      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 16 }}>
        <button
          onClick={() => setIsLogin(true)}
          style={{
            flex: 1,
            padding: 8,
            fontWeight: isLogin ? 'bold' : 'normal',
          }}
        >
          Log In
        </button>
        <button
          onClick={() => setIsLogin(false)}
          style={{
            flex: 1,
            padding: 8,
            fontWeight: !isLogin ? 'bold' : 'normal',
          }}
        >
          Sign Up
        </button>
      </div>

      {/* Render the appropriate form: */}
      {isLogin
        ? <Login  onSuccess={handleSuccess} />
        : <Signup onSuccess={handleSuccess} />
      }

      
    </div>
  );
}
