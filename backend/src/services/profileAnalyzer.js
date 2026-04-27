const STOP_WORDS = new Set(["and", "the", "for", "with", "in", "to", "a", "an"]);

export function normalizeTextToTokens(text = "") {
  return text
    .toLowerCase()
    .split(/[^a-z0-9+#.]+/)
    .map((token) => token.trim())
    .filter((token) => token && !STOP_WORDS.has(token));
}

export function analyzeProfile(input) {
  const interestTokens = [
    ...(input.interests || []),
    ...normalizeTextToTokens(input.experienceDescription || ""),
  ];

  const strengths = (input.skills || []).slice(0, 5);
  const weaknesses = [];

  if ((input.skills || []).length < 3) weaknesses.push("Needs stronger core skill stack");
  if (!input.experienceYears || input.experienceYears < 1) weaknesses.push("Limited practical experience");
  if (input.financialCondition === "Needs immediate income") {
    weaknesses.push("Requires shorter path to earning");
  }

  return {
    intent: input.preferredWorkType,
    strengths,
    weaknesses,
    inferredInterests: Array.from(new Set(interestTokens)).slice(0, 20),
  };
}
