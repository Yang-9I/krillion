import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPrompts } from "../services/api";
import { scoreAnswer } from "../utils/scoring";
import PromptCard from "../components/PromptCard";
import SaveScoreForm from "../components/SaveScoreForm";

function GamePage() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);

  useEffect(() => {
    getPrompts()
      .then((data) => setPrompts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const currentPrompt = prompts[results.length];
  const totalPoints = results.reduce((sum, result) => sum + result.points, 0);

  function handleAnswer(input) {
    const result = scoreAnswer(currentPrompt, input);
    setResults([...results, result]);
  }

  if (loading) return <p>Lade Fragen...</p>;
  if (error) return <p>Fehler: {error}</p>;

  if (currentPrompt) {
    return (
      <PromptCard
        key={currentPrompt.id}
        prompt={currentPrompt}
        onSubmit={handleAnswer}
      />
    );
  }

  return (
    <section>
      <h2>Fertig! {totalPoints} Punkte</h2>
      <ul>
        {results.map((result, index) => (
          <li key={index}>
            {prompts[index].text}: <strong>{result.input || "–"}</strong> →{" "}
            {result.valid
              ? `${result.rarity} (+${result.points})`
              : "ungültig (0)"}
          </li>
        ))}
      </ul>
      <SaveScoreForm points={totalPoints} />
      <Link to="/">Zurück zum Start</Link>
    </section>
  );
}

export default GamePage;