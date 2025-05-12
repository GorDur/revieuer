import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MovieView from "./pages/MovieView.tsx";
/* import { AuthProvider  } from "../backend/authContext.tsx";
 */
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MovieView />} />
        <Route path="/:id" element={<MovieView />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
