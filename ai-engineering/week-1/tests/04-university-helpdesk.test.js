import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, fakeModel } from "langchain";
import { getUniversityInformation } from "../04-university-helpdesk/lookup.js";
import { universityInfoTool } from "../04-university-helpdesk/tools.js";
import { createHelpdeskAgent } from "../04-university-helpdesk/agent.js";
import { createChatApp } from "../shared/chatRoute.js";
import { runAgent } from "../shared/agent.js";
import { post } from "./helpers.js";

test("lookup normalises case and spaces, and reports unknown topics", () => {
  assert.equal(getUniversityInformation("  FEES ").information, "The semester fee payment deadline is December 5.");
  assert.equal(getUniversityInformation("hostel wifi").found, false);
});

test("tool validates its input with Zod", async () => {
  assert.match(await universityInfoTool.invoke({ topic: "library" }), /8 AM to 10 PM/);
  await assert.rejects(() => universityInfoTool.invoke({ topic: 42 }));
});

test("agent calls the tool for two topics and returns only final text", async () => {
  const model = fakeModel()
    .respondWithTools([
      { name: "get_university_information", args: { topic: "examination" } },
      { name: "get_university_information", args: { topic: "fees" } },
    ])
    .respond(new AIMessage("Exams begin December 15 and fees are due December 5."));
  const agent = createHelpdeskAgent(model);
  const app = createChatApp("/helpdesk/chat", (prompt) => runAgent(agent, prompt));

  const { status, json } = await post(app, "/helpdesk/chat", { prompt: "When are exams and fees due?" });
  assert.equal(status, 200);
  assert.deepEqual(json, { response: "Exams begin December 15 and fees are due December 5." });
  assert.equal((await post(app, "/helpdesk/chat", { prompt: " " })).status, 400);
});
