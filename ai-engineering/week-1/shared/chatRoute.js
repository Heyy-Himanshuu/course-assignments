// The four agent "chat" endpoints share one contract:
//   body {prompt} -> 400 if blank, 200 {response}, 502 if the AI call fails.
import express from "express";
import { isNonEmptyString } from "./validation.js";

export function createChatApp(path, answer) {
  const app = express();
  app.use(express.json());

  app.post(path, async (req, res) => {
    const body = req.body ?? {};

    // Validate before spending money on a model call.
    if (!isNonEmptyString(body.prompt)) {
      return res.status(400).json({ error: "A non-empty prompt string is required" });
    }

    try {
      const response = await answer(body.prompt.trim(), body);
      if (!response) {
        return res.status(502).json({ error: "AI service returned an empty answer" });
      }
      return res.json({ response });
    } catch (error) {
      console.error("AI call failed:", error.message);
      return res.status(502).json({ error: "AI service failed" });
    }
  });

  // Malformed JSON in the request body is a client mistake.
  app.use((error, req, res, next) => {
    res.status(400).json({ error: "Request body must be valid JSON" });
  });

  return app;
}
