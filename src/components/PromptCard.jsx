import { useState } from "react";

function PromptCard({ prompt, onSubmit }) {
  const [input, setInput] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (input.trim() === "") return;
    onSubmit(input);
    setInput("");
  }

  return (
    <section className="prompt-card">
      <h2>{prompt.text}</h2>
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