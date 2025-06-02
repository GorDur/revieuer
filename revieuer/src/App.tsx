/*
  App.tsx
    - Header
    - Routes

  Here we define our routes which are our pages.
*/

import { Routes, Route /*Link*/, Navigate } from "react-router-dom";
import { useAuth } from "../backend/authContext.tsx";
import AuthPage from "./pages/AuthPage";
import MovieView from "./pages/MovieView.tsx";
import Header from "./components/Header.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";
import SettingsPage from "./pages/SettingsPage.tsx";

export default function App() {
  const { user, loading } = useAuth();

  if (loading) return <div>Loading…</div>;

  return (
    <div className="w-screen overflow-x-hidden">
      <Header />
      <main className="pt-16">
        <Routes>
          <Route path="/" element={<MovieView />} />
          <Route path="/:id" element={<MovieView />} />
          <Route path="/auth" element={<AuthPage />} />
          <Route
            path="/profile"
            element={user ? <ProfilePage /> : <Navigate to="/auth" replace />}
          />
          <Route path="/profile/:uid" element={<ProfilePage />} />
          <Route
            path="/settings"
            element={user ? <SettingsPage /> : <Navigate to="/auth" replace />}
          />
        </Routes>
      </main>
    </div>
  );
}
