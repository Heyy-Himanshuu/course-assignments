import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, fakeModel, tool } from "langchain";
import { z } from "zod";
import { createApp } from "../03-career-research/app.js";
import { createCareerAgent } from "../03-career-research/agent.js";
import { post } from "./helpers.js";

const valid = {
  targetRole: "Backend Developer",
  currentSkills: ["JavaScript", "Node.js"],
  experienceLevel: "Fresher",
  location: "India",
};

// Stand-in for Tavily so the test needs no network or API key.
function fakeSearch(onCall) {
  return tool(
    ({ query }) => { onCall(query); return JSON.stringify({ results: [{ url: "https://example.com/job", content: "Node.js, SQL, Docker" }] }); },
    { name: "tavily_search", description: "Search the web", schema: z.object({ query: z.string() }) },
  );
}

test("agent searches, then only the final answer is returned", async () => {
  const queries = [];
  const model = fakeModel()
    .respondWithTools([{ name: "tavily_search", args: { query: "backend developer fresher skills India" } }])
    .respond(new AIMessage("1. Current market requirements ... Sources: https://example.com/job"));
  const app = createApp(createCareerAgent(model, fakeSearch((q) => queries.push(q))));

  const { status, json } = await post(app, "/career/analyze", valid);
  assert.equal(status, 200);
  assert.equal(queries.length, 1);
  assert.deepEqual(Object.keys(json), ["response"]);
  assert.match(json.response, /example\.com\/job/);
});

test("validation: missing role, bad skills, bad weeks -> 400; empty skills allowed", async () => {
  const model = fakeModel().respond(new AIMessage("plan"));
  const app = createApp(createCareerAgent(model, fakeSearch(() => {})));
  assert.equal((await post(app, "/career/analyze", { ...valid, targetRole: "" })).status, 400);
  assert.equal((await post(app, "/career/analyze", { ...valid, currentSkills: "JavaScript" })).status, 400);
  assert.equal((await post(app, "/career/analyze", { ...valid, currentSkills: ["JS", 5] })).status, 400);
  assert.equal((await post(app, "/career/analyze", { ...valid, weeksAvailable: 0 })).status, 400);
  assert.equal((await post(app, "/career/analyze", { ...valid, currentSkills: [] })).status, 200);
});

test("model failure returns 502", async () => {
  const app = createApp(createCareerAgent(fakeModel().alwaysThrow(new Error("down")), fakeSearch(() => {})));
  assert.equal((await post(app, "/career/analyze", valid)).status, 502);
});
