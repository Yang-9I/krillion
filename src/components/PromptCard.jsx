import { useState } from "react";
import Timer from "./Timer";
import { findAnswer, findSuggestion } from "../utils/scoring";

const TIME_PER_PROMPT = 25;

function PromptCard({ prompt, onSubmit }) {
  const [input, setInput] = useState("");
  const [suggestion, setSuggestion] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();
    if (input.trim() === "") return;

    // 1. Genau richtig (oder Alias) -> direkt bewerten
    if (findAnswer(prompt, input)) {
      onSubmit(input);
      return;
    }

    // 2. Ähnlich wie eine gültige Antwort -> nachfragen
    const match = findSuggestion(prompt, input);
    if (match) {
      setSuggestion(match);
      return;
    }

    // 3. Weder noch -> wird als ungültig bewertet
    onSubmit(input);
  }

  function handleAccept() {
    onSubmit(suggestion);
  }

  function handleReject() {
    setSuggestion(null);
  }

  function handleTimeUp() {
    onSubmit(input);
  }

  return (
    <section className="prompt-card">
      <h2>{prompt.text}</h2>
      <Timer seconds={TIME_PER_PROMPT} onTimeUp={handleTimeUp} />

      {suggestion ? (
        <div className="suggestion">
          <p>
            Meintest du <strong>«{suggestion}»</strong>?
          </p>
          <div className="suggestion__actions">
            <button type="button" onClick={handleAccept}>
              Ja, genau
            </button>
            <button
              type="button"
              className="button--secondary"
              onClick={handleReject}
            >
              Nein, nochmals tippen
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Deine Antwort..."
            autoFocus
          />
          <button type="submit">Antworten</button>
        </form>
      )}
    </section>
  );
}

export default PromptCard;