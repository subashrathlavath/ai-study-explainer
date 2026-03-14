import { GoogleGenAI } from "@google/genai";

export async function getExplanation(topic: string): Promise<string> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured. Please add it to your environment.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `Explain the topic "${topic}" in simple terms suitable for a student. Keep it concise and clear.`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  const text = response.text;
  if (!text) {
    throw new Error("No explanation was generated. Please try again.");
  }

  return text;
}
