// Native Gemini SDK client, created once and reused by every request.
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
}

const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// Sends one prompt and returns only the generated text.
export async function generateText(prompt) {
  const result = await ai.models.generateContent({
    model,
    contents: prompt,
    config: { temperature: 0.3 },
  });
  return (result.text ?? "").trim();
}
