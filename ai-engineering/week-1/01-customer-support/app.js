import express from "express";
import { findBlankFields } from "../shared/validation.js";
import { allowedTones } from "./policies.js";
import { buildSupportPrompt } from "./prompt.js";

// generateText is passed in so tests can replace Gemini with a fake.
export function createApp(generateText) {
  const app = express();
  app.use(express.json());

  app.post("/support/reply", async (req, res) => {
    const body = req.body ?? {};

    const blank = findBlankFields(body, ["customerName", "complaint", "tone"]);
    if (blank.length > 0) {
      return res.status(400).json({ error: `Missing or empty fields: ${blank.join(", ")}` });
    }

    const tone = body.tone.trim().toLowerCase();
    if (!allowedTones.includes(tone)) {
      return res.status(400).json({ error: `tone must be one of: ${allowedTones.join(", ")}` });
    }

    const prompt = buildSupportPrompt({
      customerName: body.customerName.trim(),
      complaint: body.complaint.trim(),
      tone,
    });

    try {
      const response = await generateText(prompt);
      if (!response) {
        return res.status(502).json({ error: "AI service returned an empty answer" });
      }
      return res.json({ response });
    } catch (error) {
      console.error("Gemini call failed:", error.message);
      return res.status(502).json({ error: "AI service failed" });
    }
  });

  app.use((error, req, res, next) => {
    res.status(400).json({ error: "Request body must be valid JSON" });
  });

  return app;
}
