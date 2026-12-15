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