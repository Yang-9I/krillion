const API_URL = "http://localhost:3001";

export async function getPrompts() {
  const response = await fetch(`${API_URL}/prompts`);

  if (!response.ok) {
    throw new Error("Prompts konnten nicht geladen werden");
  }

  return response.json();
}