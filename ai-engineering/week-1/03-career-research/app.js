import express from "express";
import { findBlankFields, isNonEmptyString } from "../shared/validation.js";
import { runAgent } from "../shared/agent.js";
import { buildProfileMessage } from "./agent.js";

export function createApp(agent) {
  const app = express();
  app.use(express.json());

  app.post("/career/analyze", async (req, res) => {
    const body = req.body ?? {};

    const blank = findBlankFields(body, ["targetRole", "experienceLevel", "location"]);
    if (blank.length > 0) {
      return res.status(400).json({ error: `Missing or empty fields: ${blank.join(", ")}` });
    }
    // An empty array is fine (a beginner); anything else must be strings.
    if (!Array.isArray(body.currentSkills) || !body.currentSkills.every(isNonEmptyString)) {
      return res.status(400).json({ error: "currentSkills must be an array of non-empty strings" });
    }
    // Bonus: optional weeksAvailable, defaulting to the required four weeks.
    const weeksAvailable = body.weeksAvailable ?? 4;
    if (!Number.isInteger(weeksAvailable) || weeksAvailable < 1 || weeksAvailable > 12) {
      return res.status(400).json({ error: "weeksAvailable must be a whole number from 1 to 12" });
    }

    const message = buildProfileMessage({
      targetRole: body.targetRole.trim(),
      currentSkills: body.currentSkills.map((skill) => skill.trim()),
      experienceLevel: body.experienceLevel.trim(),
      location: body.location.trim(),
      weeksAvailable,
    });

    try {
      const response = await runAgent(agent, message);
      if (!response) {
        return res.status(502).json({ error: "AI service returned an empty answer" });
      }
      return res.json({ response });
    } catch (error) {
      console.error("Career agent failed:", error.message);
      return res.status(502).json({ error: "AI or search service failed" });
    }
  });

  app.use((error, req, res, next) => {
    res.status(400).json({ error: "Request body must be valid JSON" });
  });

  return app;
}
