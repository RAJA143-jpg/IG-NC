import OpenAI from "openai";

let client;

function getClient() {
  if (!process.env.OPENAI_API_KEY) return null;
  if (!client) client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return client;
}

export async function enrichSummaryWithAI(payload) {
  const openai = getClient();
  if (!openai) {
    return "AI summary unavailable (missing OPENAI_API_KEY). Showing rule-based recommendations.";
  }

  const prompt = `You are Career GPS, an Indian career advisor. Keep output practical and realistic.\n` +
    `Given this JSON, write a concise 4-5 sentence summary, include one risk note and one backup suggestion:\n${JSON.stringify(payload)}`;

  try {
    const response = await openai.responses.create({
      model: "gpt-4.1-mini",
      input: prompt,
      temperature: 0.4,
    });

    return response.output_text || "Summary could not be generated.";
  } catch (error) {
    return `AI summary unavailable (${error.message}). Showing rule-based summary.`;
  }
}
