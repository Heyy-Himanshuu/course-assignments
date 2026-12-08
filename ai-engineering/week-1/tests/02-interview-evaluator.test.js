import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, fakeModel } from "langchain";
import { createApp } from "../02-interview-evaluator/app.js";
import { post } from "./helpers.js";

const valid = {
  topic: "JavaScript",
  difficulty: "beginner",
  question: "What is a closure in JavaScript?",
  candidateAnswer: "A closure is when a function is inside another function.",
};

test("valid request returns the AI message text", async () => {
  const app = createApp(fakeModel().respond(new AIMessage("Score: 4/10\nVerdict: Partially correct")));
  const { status, json } = await post(app, "/interview/evaluate", valid);
  assert.equal(status, 200);
  assert.equal(json.response, "Score: 4/10\nVerdict: Partially correct");
});

test("blank or missing fields return 400", async () => {
  const app = createApp(fakeModel());
  assert.equal((await post(app, "/interview/evaluate", { ...valid, candidateAnswer: "  " })).status, 400);
  assert.equal((await post(app, "/interview/evaluate", { ...valid, topic: undefined })).status, 400);
  assert.equal((await post(app, "/interview/evaluate", { ...valid, referenceAnswer: "" })).status, 400);
});

test("upstream failure returns 502", async () => {
  const app = createApp(fakeModel().alwaysThrow(new Error("quota")));
  assert.equal((await post(app, "/interview/evaluate", valid)).status, 502);
});
