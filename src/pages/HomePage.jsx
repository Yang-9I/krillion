import { Link } from "react-router";
import { RARITY_POINTS } from "../utils/scoring";

function HomePage() {
  return (
    <section>
      <h2>So funktioniert's</h2>
      <p>
        Du hast pro Prompt 25 Sekunden. Gültig sind viele Antworten, aber je
        seltener deine Antwort ist, desto mehr Punkte bekommst du.
      </p>

      <ul>
        {Object.entries(RARITY_POINTS).map(([rarity, points]) => (
          <li key={rarity}>
            {rarity}: {points} Punkte
          </li>
        ))}
      </ul>

      <Link to="/play">Spiel starten</Link>
    </section>
  );
}

export default HomePage;