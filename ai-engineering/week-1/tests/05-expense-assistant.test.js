import test from "node:test";
import assert from "node:assert/strict";
import { AIMessage, fakeModel } from "langchain";
import * as calc from "../05-expense-assistant/calculations.js";
import { expenses } from "../05-expense-assistant/expenseData.js";
import { categoryExpensesTool } from "../05-expense-assistant/tools.js";
import { createExpenseAgent } from "../05-expense-assistant/agent.js";
import { runAgent } from "../shared/agent.js";

test("calculations match the reference table", () => {
  assert.equal(calc.getTotalExpenses(), 13500);
  assert.deepEqual(calc.getExpenseBreakdown(), { food: 2200, travel: 1800, shopping: 5500, entertainment: 2200, utilities: 1800 });
  assert.equal(calc.getCategoryExpenses(" Food ").total, 2200);
  assert.equal(calc.getCategoryExpenses("rent").found, false);
  assert.equal(calc.getBudgetStatus().remaining, 6500);
});

test("proposed INR 8,000 purchase exceeds the budget by INR 1,500", () => {
  const status = calc.getBudgetStatus(8000);
  assert.equal(status.affordable, false);
  assert.equal(status.shortfall, 1500);
});

test("edge cases: empty data and an exceeded budget", () => {
  assert.equal(calc.getTotalExpenses([]), 0);
  assert.equal(calc.getBudgetStatus(undefined, [{ id: 1, category: "x", amount: 500 }], 100).overBudget, true);
});

test("category tool rejects a non-string category", async () => {
  await assert.rejects(() => categoryExpensesTool.invoke({ category: 7 }));
});

test("add_expense only writes when the application authorises it", async () => {
  const before = expenses.length;
  const call = [{ name: "add_expense", args: { category: "rent", amount: 100 } }];

  const denied = createExpenseAgent(fakeModel().respondWithTools(call).respond(new AIMessage("Not authorised.")));
  await runAgent(denied, "Add 100 for rent", { context: { allowWrites: false } });
  assert.equal(expenses.length, before);

  const allowed = createExpenseAgent(fakeModel().respondWithTools(call).respond(new AIMessage("Added.")));
  await runAgent(allowed, "Add 100 for rent", { context: { allowWrites: true } });
  assert.equal(expenses.length, before + 1);
  expenses.pop(); // restore starter data

  assert.throws(() => calc.addExpense("rent", -5, []));
});
