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