import { Routes, Route, Link, Navigate  } from "react-router-dom";
import { useAuth } from "../backend/authContext.tsx";

import AuthPage from "./pages/AuthPage";
import LogoutButton from "../backend/signOut";
import ProfilePage   from './pages/ProfilePage';
import MovieView from "./pages/MovieView.tsx"; // your protected home page

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading…</div>;

  return (
    <div>
      {/* top‐right control: either Logout or go to Auth */}
      <div style={{ position: "absolute", top: 16, right: 16 }}>
        {user ? 
            (
             <>
               <Link to="/profile">
                 <button style={{ marginRight: 8 }}>Profile</button>
               </Link>
               <LogoutButton />
             </>
            ) : <Link to="/auth"><button>Log In / Sign Up</button></Link>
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
