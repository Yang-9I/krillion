import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getPrompts } from "../services/api";
import { scoreAnswer } from "../utils/scoring";
import PromptCard from "../components/PromptCard";
import AnswerFeedback from "../components/AnswerFeedback";
import SaveScoreForm from "../components/SaveScoreForm";
import { shuffle } from "../utils/shuffle";

const FEEDBACK_DURATION = 1500;
const PROMPTS_PER_GAME = 7;

function GamePage() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [results, setResults] = useState([]);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    getPrompts()
      .then((data) => setPrompts(shuffle(data).slice(0, PROMPTS_PER_GAME)))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!feedback) return;

    const timeoutId = setTimeout(() => {
      setResults((prev) => [...prev, feedback]);
      setFeedback(null);
    }, FEEDBACK_DURATION);

    return () => clearTimeout(timeoutId);
  }, [feedback]);

  const currentPrompt = prompts[results.length];
  const totalPoints = results.reduce((sum, result) => sum + result.points, 0);

  function handleAnswer(input) {
    setFeedback(scoreAnswer(currentPrompt, input));
  }

  if (loading) return <p>Lade Fragen...</p>;
  if (error) return <p>Fehler: {error}</p>;

  if (feedback) {
    return <AnswerFeedback result={feedback} />;
  }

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