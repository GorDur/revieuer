import { Navigate, Routes, Route, Link } from "react-router-dom";
import { useAuth } from "../backend/authContext.tsx";

import AuthPage from "./pages/AuthPage";
import LogoutButton from "../backend/signOut";
import MovieView from "./pages/MovieView.tsx"; // your protected home page

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading…</div>;

  return (
    <div>
      {/* top‐right control: either Logout or go to Auth */}
      <div style={{ position: "absolute", top: 16, right: 16 }}>
        {user ? (
          <LogoutButton />
        ) : (
          <Link to="/auth">
            <button>Log In / Sign Up</button>
          </Link>
        )}
      </div>

      <Routes>
        <Route path="/" element={<MovieView />} />
        <Route path="/:id" element={<MovieView />} />
        <Route path="/auth" element={<AuthPage />} />
      </Routes>
    </div>
  );
}
