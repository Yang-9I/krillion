import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { createPrompt, getPrompt, updatePrompt } from "../services/api";
import { RARITY_POINTS } from "../utils/scoring";

const RARITIES = Object.keys(RARITY_POINTS);

function createEmptyAnswer() {
  return { id: crypto.randomUUID(), text: "", rarity: "common", aliases: "" };
}

function PromptFormPage() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const navigate = useNavigate();

  const [text, setText] = useState("");
  const [answers, setAnswers] = useState([createEmptyAnswer()]);
  const [loading, setLoading] = useState(isEdit);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isEdit) return;

    getPrompt(id)
      .then((prompt) => {
        setText(prompt.text);
        setAnswers(
          prompt.answers.map((answer) => ({
            id: crypto.randomUUID(),
            text: answer.text,
            rarity: answer.rarity,
            aliases: answer.aliases.join(", "),
          }))
        );
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [id, isEdit]);

  function updateAnswer(answerId, field, value) {
    setAnswers(
      answers.map((answer) =>
        answer.id === answerId ? { ...answer, [field]: value } : answer
      )
    );
  }

  function addAnswer() {
    setAnswers([...answers, createEmptyAnswer()]);
  }

  function removeAnswer(answerId) {
    setAnswers(answers.filter((answer) => answer.id !== answerId));
  }

  async function handleSubmit(event) {
    event.preventDefault();

    if (text.trim() === "") {
      setError("Bitte gib einen Prompt ein.");
      return;
    }

    if (answers.length === 0 || answers.some((a) => a.text.trim() === "")) {
      setError("Es braucht mindestens eine Antwort, und jede Antwort braucht einen Text.");
      return;
    }

    const prompt = {
      text: text.trim(),
      answers: answers.map((answer) => ({
        text: answer.text.trim(),
        rarity: answer.rarity,
        aliases: answer.aliases
          .split(",")
          .map((alias) => alias.trim())
          .filter((alias) => alias !== ""),
      })),
    };

    setSaving(true);
    setError(null);

    try {
      if (isEdit) {
        await updatePrompt(id, prompt);
      } else {
        await createPrompt(prompt);
      }
      navigate("/admin");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  if (loading) return <p>Lade Prompt...</p>;

  return (
    <section>
      <h2>{isEdit ? "Prompt bearbeiten" : "Neuer Prompt"}</h2>

      <form onSubmit={handleSubmit}>
        <label>
          Prompt
          <input
            type="text"
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="z.B. Nenne ein Tier mit vier Beinen"
          />
        </label>

        <h3>Antworten</h3>

        {answers.map((answer) => (
          <div key={answer.id} className="answer-row">
            <input
              type="text"
              value={answer.text}
              onChange={(event) =>
                updateAnswer(answer.id, "text", event.target.value)
              }
              placeholder="Antwort"
            />
            <select
              value={answer.rarity}
              onChange={(event) =>
                updateAnswer(answer.id, "rarity", event.target.value)
              }
            >
              {RARITIES.map((rarity) => (
                <option key={rarity} value={rarity}>
                  {rarity}
                </option>
              ))}
            </select>
            <input
              type="text"
              value={answer.aliases}
              onChange={(event) =>
                updateAnswer(answer.id, "aliases", event.target.value)
              }
              placeholder="Aliases, mit Komma getrennt"
            />
            <button type="button" onClick={() => removeAnswer(answer.id)}>
              Entfernen
            </button>
          </div>
        ))}

        <button type="button" onClick={addAnswer}>
          + Antwort hinzufügen
        </button>

        {error && <p className="error">{error}</p>}

        <div>
          <button type="submit" disabled={saving}>
            {saving ? "Speichern..." : "Speichern"}
          </button>
          <Link to="/admin">Abbrechen</Link>
        </div>
      </form>
    </section>
  );
}

export default PromptFormPage;