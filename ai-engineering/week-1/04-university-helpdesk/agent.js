import { createAgent } from "langchain";
import { universityInfoTool } from "./tools.js";

// The policies themselves are NOT pasted here. The model has to call the
// tool to learn them, so changing universityData.js changes the answers.
const instructions = `You are the helpdesk assistant for a university.

- Every university-specific fact must come from the get_university_information tool. Call it before answering, once for each topic in the question.
- Map the student's wording to a topic, for example "closing time" -> library, "exam dates" -> examination, "late homework" -> assignments.
- If the tool returns found:false, say the information is not available with the helpdesk and suggest contacting the administration office. Do not guess.
- State only what the policy says. Do not invent consequences, exceptions or guarantees. "Eligible to apply" is not the same as "guaranteed".
- You may apply simple reasoning to the retrieved fact (for example comparing a percentage or a time with the stated limit).
- Keep answers short and clear.`;

export function createHelpdeskAgent(model) {
  return createAgent({ model, tools: [universityInfoTool], systemPrompt: instructions });
}
