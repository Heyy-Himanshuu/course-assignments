import express from "express";
import { findBlankFields, isNonEmptyString } from "../shared/validation.js";
import { messageText } from "../shared/agent.js";
import { evaluatorInstructions, buildEvaluationInput } from "./prompt.js";

// llm is any LangChain chat model (the real one, or a fake in tests).
export function createApp(llm) {
  const app = express();
  app.use(express.json());

  app.post("/interview/evaluate", async (req, res) => {
    const body = req.body ?? {};

    const blank = findBlankFields(body, ["topic", "difficulty", "question", "candidateAnswer"]);
    if (blank.length > 0) {
      return res.status(400).json({ error: `Missing or empty fields: ${blank.join(", ")}` });
    }
    // referenceAnswer is optional, but if sent it must be a real string.
    if (body.referenceAnswer !== undefined && !isNonEmptyString(body.referenceAnswer)) {
      return res.status(400).json({ error: "referenceAnswer must be a non-empty string when provided" });
    }

    const input = buildEvaluationInput({
      topic: body.topic.trim(),
      difficulty: body.difficulty.trim(),
      question: body.question.trim(),
      candidateAnswer: body.candidateAnswer.trim(),
      referenceAnswer: body.referenceAnswer?.trim(),
    });

    try {
      // invoke() returns an AIMessage object, not a plain string.
      const aiMessage = await llm.invoke([
        { role: "system", content: evaluatorInstructions },
        { role: "user", content: input },
      ]);
      const response = messageText(aiMessage);
      if (!response) {
        return res.status(502).json({ error: "AI service returned an empty answer" });
      }
      return res.json({ response });
    } catch (error) {
      console.error("LangChain call failed:", error.message);
      return res.status(502).json({ error: "AI service failed" });
    }
  });

  app.use((error, req, res, next) => {
    res.status(400).json({ error: "Request body must be valid JSON" });
  });

  return app;
}
