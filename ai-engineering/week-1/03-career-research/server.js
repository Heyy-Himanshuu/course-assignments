import { llm } from "../shared/llm.js";
import { createApp } from "./app.js";
import { createCareerAgent, createSearchTool } from "./agent.js";

if (!process.env.TAVILY_API_KEY) {
  throw new Error("Missing TAVILY_API_KEY. Add it to .env.");
}

const agent = createCareerAgent(llm, createSearchTool());
const PORT = process.env.PORT || 3003;
createApp(agent).listen(PORT, () => {
  console.log(`03 Career Research Assistant on http://localhost:${PORT}`);
});
