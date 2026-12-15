import { useEffect, useState } from "react";
import { getPrompts } from "./services/api";
import "./App.css";

function App() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPrompts()
      .then((data) => setPrompts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Lade Fragen...</p>;
  if (error) return <p>Fehler: {error}</p>;

  return (
    <main>
      <h1>Krillion</h1>
      <p>Finde die seltenste Antwort.</p>
      <ul>
        {prompts.map((prompt) => (
          <li key={prompt.id}>
            {prompt.text} ({prompt.answers.length} Antworten)
          </li>
        ))}
      </ul>
    </main>
  );
}

export default App;