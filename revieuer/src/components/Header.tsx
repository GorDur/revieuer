/*
  Header.tsx
    - Logo
    - Home/Profile and LogoutButton or Log in / Sign up LogoutButton

  Buttons change based on if the user is logged in and if the user is onClick
  their profile page or not.
  Always visible since it is rendered from App.tsx.
*/

import React from "react";
import { useAuth } from "../../backend/authContext";
import LogoutButton from "../../backend/signOut";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Header: React.FC = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <header className="w-full h-16 bg-gray-700 flex items-center fixed justify-between p-4 top-0">
      <Link to="/">
        <div>
          <img
            src="/logo-full.svg"
            alt="Revieuer"
            className="w-36 h-auto object-contain"
          />
        </div>
      </Link>
      <div style={{ position: "absolute", top: 10, right: 16 }}>
        {user ? (
          <>
            {location.pathname === "/profile" ? (
              <button onClick={() => navigate("/")} style={{ marginRight: 8 }}>
                Home
              </button>
            ) : (
              <Link to="/profile">
                <button style={{ marginRight: 8 }}>Profile</button>
              </Link>
            )}
            <LogoutButton />
          </>
        ) : location.pathname === "/auth" ? (
          <button onClick={() => navigate("/")} style={{ marginRight: 8 }}>
            Home
          </button>
        ) : (
          <Link to="/auth">
            <button>Log In / Sign Up</button>
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
