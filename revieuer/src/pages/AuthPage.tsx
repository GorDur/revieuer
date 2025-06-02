/*
  AuthPage.tsx
    - Login or Signup

  Here we handle signing in and logging in users using our backend firebase
  functions.
*/

import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Login from "../../backend/signIn";
import Signup from "../../backend/signUp";

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  // grab where we came from (default to “/”)
  const location = useLocation();
  const navigate = useNavigate();
  const from = (location.state as any)?.from || "/";

  // callback to hand down to your forms
  const handleSuccess = () => {
    navigate(from, { replace: true });
  };

  return (
    <div className="flex justify-center items-center w-full h-full bg-gray-1000">
      <div className="w-full max-w-md bg-black rounded-xl shadow-lg p-6 min-h-[500px] overflow-hidden">
        <div className="flex mb-6">
          <button
            onClick={() => setIsLogin(true)}
            className={`
              flex-1 py-2
              ${
                isLogin
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }
              rounded-l
            `}
          >
            Log In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`
              flex-1 py-2
              ${
                !isLogin
                  ? "bg-green-600 text-white"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }
              rounded-r
            `}
          >
            Sign Up
          </button>
        </div>

        <div className="transition-all duration-300 ease-in-out">
          {isLogin ? (
            <Login onSuccess={handleSuccess} />
          ) : (
            <Signup onSuccess={handleSuccess} />
          )}
        </div>
      </div>
    </div>
  );
}
