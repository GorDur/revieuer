import { Routes, Route, Link, Navigate, useLocation, useNavigate  } from "react-router-dom";
import { useAuth } from "../backend/authContext.tsx";

import AuthPage from "./pages/AuthPage";
import LogoutButton from "../backend/signOut";
import ProfilePage   from './pages/ProfilePage';
import MovieView from "./pages/MovieView.tsx"; // your protected home page

export default function App() {
  const { user, loading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  if (loading) return <div>Loading…</div>;

  return (
    <div>
      {/* top‐right control: either Logout or go to Auth */}
      <div style={{ position: "absolute", top: 16, right: 16 }}>
        {user ? 
            (
             <>
               {location.pathname === "/profile" ? (
              <button onClick={() => navigate('/')} style={{ marginRight: 8 }}>
                Home
              </button>
            ) : (
              <Link to="/profile">
                <button style={{ marginRight: 8 }}>Profile</button>
              </Link>
            )}
               <LogoutButton />
             </>
            ) : (
            location.pathname === "/auth" ? (
              <button onClick={() => navigate('/')} style={{ marginRight: 8 }}>
                Home
              </button>
            ) : (
              <Link to="/auth">
                <button>Log In / Sign Up</button>
              </Link>
            )
          )
        }
      </div>

      <Routes>
        <Route path="/" element={<MovieView />} />
        <Route path="/:id" element={<MovieView />} />
        <Route path="/auth" element={<AuthPage />} />
        <Route
          path="/profile"
          element={
            user
              ? <ProfilePage />
              : <Navigate to="/auth" replace />
          }
       />
      </Routes>
    </div>
  );
}
