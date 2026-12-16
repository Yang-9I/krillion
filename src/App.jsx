import { NavLink, Route, Routes } from "react-router";
import HomePage from "./pages/HomePage";
import GamePage from "./pages/GamePage";
import HighscorePage from "./pages/HighscorePage";
import "./App.css";
import AdminPage from "./pages/AdminPage";

function App() {
  return (
    <>
      <header>
        <h1>Krillion</h1>
        <nav>
          <NavLink to="/">Start</NavLink>
          <NavLink to="/play">Spielen</NavLink>
          <NavLink to="/highscores">Highscores</NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/play" element={<GamePage />} />
          <Route path="/highscores" element={<HighscorePage />} />
          <Route path="*" element={<p>Seite nicht gefunden.</p>} />
        </Routes>
      </main>
    </>
  );
}

export default App;