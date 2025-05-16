import { Routes, Route, /*Link*/ 
Navigate} from "react-router-dom";
import { useAuth } from "../backend/authContext.tsx";
import AuthPage from "./pages/AuthPage";
// import LogoutButton from "../backend/signOut";
import MovieView from "./pages/MovieView.tsx";
import Header from "./components/Header.tsx";
import ProfilePage from "./pages/ProfilePage.tsx";

export default function App() {
  const { user, loading } = useAuth();
  if (loading) return <div>Loading…</div>;

  return (
    <div className="w-screenoverflow-hidden">
      {/* <div className="absolute top-4 right-4 z-10">
        {user ? (
          <LogoutButton />
        ) : (
          <Link to="/auth">
            <button className="p-2 bg-blue-500 text-white rounded">
              Log In / Sign Up
            </button>
          </Link>
        )}
      </div> */}
      <Header />
      <main className="pt-16">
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
      </main>
    </div>
  );
}
