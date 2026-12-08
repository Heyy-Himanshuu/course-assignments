// One reusable LangChain chat model for assignments 02-06.
import "dotenv/config";
import { ChatGoogle } from "@langchain/google";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("Missing GEMINI_API_KEY. Copy .env.example to .env and add your key.");
}

export const modelName = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// Created once, outside any request handler, and imported wherever needed.
export const llm = new ChatGoogle({
  model: modelName,
  apiKey: process.env.GEMINI_API_KEY,
  temperature: 0.2, // low temperature = less random wording, steadier answers
  maxRetries: 2,
});
