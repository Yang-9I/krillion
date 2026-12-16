export const RARITY_POINTS = {
  common: 10,
  uncommon: 25,
  rare: 50,
  epic: 75,
  krillion: 100,
};

export function normalize(text) {
  return text
    .trim()
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export function findAnswer(prompt, input) {
  const value = normalize(input);

  return (
    prompt.answers.find(
      (answer) =>
        normalize(answer.text) === value ||
        answer.aliases.some((alias) => normalize(alias) === value)
    ) ?? null
  );
}

export function scoreAnswer(prompt, input) {
  const answer = findAnswer(prompt, input);

  if (!answer) {
    return { input, valid: false, rarity: null, points: 0 };
  }

  return {
    input,
    valid: true,
    rarity: answer.rarity,
    points: RARITY_POINTS[answer.rarity],
  };
}

// ----- Tippfehler-Toleranz -----

// Wie viele Änderungen braucht es, um a in b zu verwandeln?
// (Buchstabe einfügen, löschen, ersetzen oder zwei Nachbarn vertauschen)
export function typoDistance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) =>
    Array.from({ length: b.length + 1 }, (_, j) =>
      i === 0 ? j : j === 0 ? i : 0
    )
  );

  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;

      d[i][j] = Math.min(
        d[i - 1][j] + 1, // löschen
        d[i][j - 1] + 1, // einfügen
        d[i - 1][j - 1] + cost // ersetzen
      );

      // vertauscht, z.B. "kneia" statt "kenia"
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
        d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
      }
    }
  }

  return d[a.length][b.length];
}

// Wie viele Fehler sind je nach Wortlänge erlaubt?
function allowedTypos(length) {
  if (length <= 2) return 0;
  if (length <= 8) return 1;
  return 2;
}

// Gibt die ähnlichste gültige Schreibweise zurück oder null
export function findSuggestion(prompt, input) {
  const value = normalize(input);
  if (value === "") return null;

  let suggestion = null;
  let smallestDistance = Infinity;

  for (const answer of prompt.answers) {
    for (const candidate of [answer.text, ...answer.aliases]) {
      const target = normalize(candidate);
      const distance = typoDistance(value, target);

      if (distance <= allowedTypos(target.length) && distance < smallestDistance) {
        suggestion = candidate;
        smallestDistance = distance;
      }
    }
  }

  return suggestion;
}