import { useState } from "react";
import Timer from "./Timer";

const TIME_PER_PROMPT = 25;

function PromptCard({ prompt, onSubmit }) {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (input.trim() === "") return;
    onSubmit(input);
    setInput("");
  }
  function handleTimeUp() {
  onSubmit(input);
}

  return (
    <section className="prompt-card">
      <h2>{prompt.text}</h2>
      <Timer seconds={TIME_PER_PROMPT} onTimeUp={handleTimeUp} />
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
    </section>
  );
}

export default PromptCard;