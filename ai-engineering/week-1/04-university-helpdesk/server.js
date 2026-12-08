import { llm } from "../shared/llm.js";
import { runAgent } from "../shared/agent.js";
import { createChatApp } from "../shared/chatRoute.js";
import { createHelpdeskAgent } from "./agent.js";

const agent = createHelpdeskAgent(llm);
const app = createChatApp("/helpdesk/chat", (prompt) => runAgent(agent, prompt));

const PORT = process.env.PORT || 3004;
app.listen(PORT, () => console.log(`04 University Helpdesk Agent on http://localhost:${PORT}`));
