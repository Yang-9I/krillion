import { NavLink, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import GamePage from "./pages/GamePage";
import HighscorePage from "./pages/HighscorePage";
import "./App.css";
import AdminPage from "./pages/AdminPage";
import PromptFormPage from "./pages/PromptFormPage";

function App() {
  return (
    <>
      <header>
        <h1>Krillion</h1>
        <nav>
          <NavLink to="/">Start</NavLink>
          <NavLink to="/play">Spielen</NavLink>
          <NavLink to="/highscores">Highscores</NavLink>
          <NavLink to="/admin">Admin</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<GamePage />} />
          <Route path="/highscores" element={<HighscorePage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin/new" element={<PromptFormPage />} />
          <Route path="/admin/edit/:id" element={<PromptFormPage />} />
          <Route path="*" element={<p>Seite nicht gefunden.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;