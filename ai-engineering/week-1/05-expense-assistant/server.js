import { llm } from "../shared/llm.js";
import { runAgent } from "../shared/agent.js";
import { createChatApp } from "../shared/chatRoute.js";
import { createExpenseAgent } from "./agent.js";

const agent = createExpenseAgent(llm);

// confirmAddExpense must be exactly true in the request body before the
// add_expense tool is allowed to change data.
const app = createChatApp("/expenses/chat", (prompt, body) =>
  runAgent(agent, prompt, { context: { allowWrites: body.confirmAddExpense === true } }),
);

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => console.log(`05 Smart Expense Assistant on http://localhost:${PORT}`));
