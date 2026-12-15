import { useEffect, useState } from "react";
import { getPrompts } from "./services/api";
import "./App.css";
import PromptCard from "./components/PromptCard";

function App() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [answers, setAnswers] = useState([]);

function handleAnswer(input) {
  setAnswers([...answers, input]);
}

  useEffect(() => {
    getPrompts()
      .then((data) => setPrompts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const currentPrompt = prompts[answers.length];

  if (loading) return <p>Lade Fragen...</p>;
  if (error) return <p>Fehler: {error}</p>;

  return (
    <main>
      <h1>Krillion</h1>
      <p>Finde die seltenste Antwort.</p>
        {currentPrompt ? (
        <PromptCard
        key={currentPrompt.id}
        prompt={currentPrompt}
        onSubmit={handleAnswer}
      />
    ) : (
      <section>
        <h2>Fertig!</h2>
        <ul>
          {answers.map((answer, index) => (
            <li key={index}>
              {prompts[index].text}: <strong>{answer}</strong>
            </li>
            ))}
         </ul>
        </section>
       )}
    </main>
  );
}

export default App;