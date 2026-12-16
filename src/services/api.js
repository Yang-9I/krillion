const API_URL = "http://localhost:3001";

// ----- Prompts -----

export async function getPrompts() {
  const response = await fetch(`${API_URL}/prompts`);

  if (!response.ok) {
    throw new Error("Prompts konnten nicht geladen werden");
  }

  return response.json();
}

export async function getPrompt(id) {
  const response = await fetch(`${API_URL}/prompts/${id}`);

  if (!response.ok) {
    throw new Error("Prompt konnte nicht geladen werden");
  }

  return response.json();
}

export async function createPrompt(prompt) {
  const response = await fetch(`${API_URL}/prompts`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(prompt),
  });

  if (!response.ok) {
    throw new Error("Prompt konnte nicht erstellt werden");
  }

  return response.json();
}

export async function updatePrompt(id, prompt) {
  const response = await fetch(`${API_URL}/prompts/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ ...prompt, id }),
  });

  if (!response.ok) {
    throw new Error("Prompt konnte nicht gespeichert werden");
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

// ----- Highscores -----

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