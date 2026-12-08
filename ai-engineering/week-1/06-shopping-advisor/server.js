import { llm } from "../shared/llm.js";
import { runAgent } from "../shared/agent.js";
import { createChatApp } from "../shared/chatRoute.js";
import { createShoppingAgent } from "./agent.js";
import { createWebSearchTool } from "./tools.js";

if (!process.env.TAVILY_API_KEY) {
  throw new Error("Missing TAVILY_API_KEY. Add it to .env.");
}

const agent = createShoppingAgent(llm, createWebSearchTool());
const app = createChatApp("/shopping/chat", (prompt) => runAgent(agent, prompt));

const PORT = process.env.PORT || 3006;
app.listen(PORT, () => console.log(`06 Shopping Advisor Agent on http://localhost:${PORT}`));
