// Helpers for the agent assignments (03-06).

// Print each real tool execution in the terminal. Tools call this themselves,
// so a log line here means the JavaScript callback actually ran.
export function logToolCall(name, input, output) {
  console.log(`[tool] ${name} input=${JSON.stringify(input)} output=${JSON.stringify(output)}`);
}

// Pull plain text out of a message whose content may be a string or an
// array of content blocks.
export function messageText(message) {
  if (!message) return "";
  if (typeof message.content === "string") return message.content.trim();
  if (Array.isArray(message.content)) {
    return message.content
      .filter((block) => block.type === "text")
      .map((block) => block.text)
      .join("")
      .trim();
  }
  return "";
}

// Run the agent and return only the final AI answer. The intermediate
// tool requests and tool results stay on the server.
export async function runAgent(agent, prompt, options) {
  const result = await agent.invoke({ messages: [{ role: "user", content: prompt }] }, options);

  // Development trace: which tools did the model ask for?
  for (const message of result.messages) {
    for (const call of message.tool_calls ?? []) {
      console.log(`[agent] model requested ${call.name} ${JSON.stringify(call.args)}`);
    }
  }

  const lastMessage = result.messages[result.messages.length - 1];
  return messageText(lastMessage);
}
