function AnswerFeedback({ result }) {
  const variant = result.valid ? result.rarity : "invalid";

  return (
    <section className={`feedback feedback--${variant}`}>
      <p className="feedback__input">{result.input || "Keine Antwort"}</p>
      <p className="feedback__rarity">
        {result.valid ? result.rarity : "ungültig"}
      </p>
      <p className="feedback__points">+{result.points} Punkte</p>
    </section>
  );
}

export default AnswerFeedback;