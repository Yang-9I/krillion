import { useState } from "react";
import { useNavigate } from "react-router";
import { saveHighscore } from "../services/api";

function SaveScoreForm({ points }) {
  const [name, setName] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      setError("Bitte gib einen Namen ein.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await saveHighscore({
        name: name.trim(),
        points,
        date: new Date().toISOString(),
      });
      navigate("/highscores");
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        placeholder="Dein Name"
        maxLength={20}
      />
      <button type="submit" disabled={saving}>
        {saving ? "Speichern..." : "Highscore speichern"}
      </button>
      {error && <p className="error">{error}</p>}
    </form>
  );
}

export default SaveScoreForm;