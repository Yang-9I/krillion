const API_URL = "http://localhost:3001";

export async function getPrompts() {
  const response = await fetch(`${API_URL}/prompts`);

  if (!response.ok) {
    throw new Error("Prompts konnten nicht geladen werden");
  }

  return response.json();
}

export async function deletePrompt(id) {
  const response = await fetch(`${API_URL}/prompts/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("Prompt konnte nicht gelöscht werden");
  }
}

export async function getHighscores() {
  const response = await fetch(`${API_URL}/highscores`);

  if (!response.ok) {
    throw new Error("Highscores konnten nicht geladen werden");
  }

  return response.json();
}

export async function saveHighscore(highscore) {
  const response = await fetch(`${API_URL}/highscores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(highscore),
  });

  if (!response.ok) {
    throw new Error("Highscore konnte nicht gespeichert werden");
  }

  return response.json();
}