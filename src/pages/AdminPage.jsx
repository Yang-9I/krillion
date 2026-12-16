import { useEffect, useState } from "react";
import { deletePrompt, getPrompts } from "../services/api";
import { Link } from "react-router";

function AdminPage() {
  const [prompts, setPrompts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    getPrompts()
      .then((data) => setPrompts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  async function handleDelete(prompt) {
    const confirmed = window.confirm(`"${prompt.text}" wirklich löschen?`);
    if (!confirmed) return;

    try {
      await deletePrompt(prompt.id);
      setPrompts(prompts.filter((p) => p.id !== prompt.id));
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p>Lade Prompts...</p>;
  if (error) return <p>Fehler: {error}</p>;

  return (
    <section>
      <h2>Admin: Prompts verwalten</h2>

      <Link to="/admin/new">+ Neuer Prompt</Link>

      <table>
        <thead>
          <tr>
            <th>Prompt</th>
            <th>Antworten</th>
            <th>Aktionen</th>
          </tr>
        </thead>
        <tbody>
          {prompts.map((prompt) => (
            <tr key={prompt.id}>
              <td>{prompt.text}</td>
              <td>{prompt.answers.length}</td>
              <td>
                <Link to={`/admin/edit/${prompt.id}`}>Bearbeiten</Link>
                <button onClick={() => handleDelete(prompt)}>Löschen</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}

export default AdminPage;