import { useEffect, useState } from "react";
import { getHighscores } from "../services/api";

function HighscorePage() {
  const [highscores, setHighscores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getHighscores()
      .then((data) => setHighscores(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const topTen = [...highscores]
    .sort((a, b) => b.points - a.points)
    .slice(0, 10);

  if (loading) return <p>Lade Highscores...</p>;
  if (error) return <p>Fehler: {error}</p>;

  return (
    <section>
      <h2>Highscores</h2>

      {topTen.length === 0 ? (
        <p>Noch keine Einträge.</p>
      ) : (
        <ol>
          {topTen.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.name}</strong>: {entry.points} Punkte (
              {new Date(entry.date).toLocaleDateString("de-CH")})
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}

export default HighscorePage;