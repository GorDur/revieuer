import React from "react";
import { useAuth } from "../../backend/authContext";
import LogoutButton from "../../backend/signOut";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const { user, loading } = useAuth();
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
            <Link to="/profile">
              <button style={{ marginRight: 8 }}>Profile</button>
            </Link>
            <LogoutButton />
          </>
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
