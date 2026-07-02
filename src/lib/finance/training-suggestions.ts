const TRAINING_KEYWORDS = [
  { pattern: /academia|smart fit|bodytech|gym/i, hobbyId: "musculacao", label: "musculação" },
  { pattern: /corrida|maratona|nike run|strava/i, hobbyId: "corrida", label: "corrida" },
  { pattern: /natacao|natação|clube aquático/i, hobbyId: "natacao", label: "natação" },
];

export function detectTrainingFromDescription(descricao: string): {
  hobbyId: string;
  label: string;
} | null {
  for (const kw of TRAINING_KEYWORDS) {
    if (kw.pattern.test(descricao)) {
      return { hobbyId: kw.hobbyId, label: kw.label };
    }
  }
  return null;
}

export function suggestTrainingLinks(descriptions: string[]): string[] {
  const suggestions: string[] = [];
  const seen = new Set<string>();

  for (const desc of descriptions) {
    const match = detectTrainingFromDescription(desc);
    if (match && !seen.has(match.hobbyId)) {
      seen.add(match.hobbyId);
      suggestions.push(
        `Isso parece gasto de ${match.label} — quer vincular ao seu hábito de ${match.label}?`
      );
    }
  }

  return suggestions;
}
