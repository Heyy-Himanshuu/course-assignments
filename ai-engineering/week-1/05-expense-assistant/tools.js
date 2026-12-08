import { tool } from "langchain";
import { z } from "zod";
import { logToolCall } from "../shared/agent.js";
import {
  addExpense,
  getBudgetStatus,
  getCategoryExpenses,
  getExpenseBreakdown,
  getTotalExpenses,
} from "./calculations.js";

const noInput = z.object({});

export const totalExpensesTool = tool(
  () => {
    const result = { currency: "INR", total: getTotalExpenses() };
    logToolCall("get_total_expenses", {}, result);
    return JSON.stringify(result);
  },
  {
    name: "get_total_expenses",
    description: "Total money spent this month across all categories, in INR.",
    schema: noInput,
  },
);

export const categoryExpensesTool = tool(
  ({ category }) => {
    const result = getCategoryExpenses(category);
    logToolCall("get_category_expenses", { category }, result);
    return JSON.stringify(result);
  },
  {
    name: "get_category_expenses",
    description: "Total spent in one category this month, in INR. Returns found:false if the category has no records.",
    schema: z.object({
      category: z.string().describe("Expense category, e.g. food, travel, shopping, entertainment, utilities"),
    }),
  },
);

export const expenseBreakdownTool = tool(
  () => {
    const result = { currency: "INR", breakdown: getExpenseBreakdown() };
    logToolCall("get_expense_breakdown", {}, result);
    return JSON.stringify(result);
  },
  {
    name: "get_expense_breakdown",
    description: "Spending grouped by category, in INR. Use it to compare categories or find the highest and lowest.",
    schema: noInput,
  },
);

export const budgetStatusTool = tool(
  ({ proposedAmount }) => {
    const result = getBudgetStatus(proposedAmount);
    logToolCall("get_budget_status", { proposedAmount }, result);
    return JSON.stringify(result);
  },
  {
    name: "get_budget_status",
    description:
      "Monthly budget, total spent and remaining balance, in INR. " +
      "Pass proposedAmount to check whether an extra purchase fits; the result gives the exact shortfall.",
    schema: z.object({
      proposedAmount: z.number().positive().optional().describe("Optional extra purchase amount in INR to test against the remaining budget"),
    }),
  },
);

// Bonus tool. Whether writing is allowed is decided by the application
// (the confirmAddExpense flag in the HTTP request), passed in as run context.
// The model cannot grant itself permission by "deciding" the user agreed.
export const addExpenseTool = tool(
  ({ category, amount }, runtime) => {
    if (runtime?.context?.allowWrites !== true) {
      const refused = {
        added: false,
        message: 'Not authorised. Ask the user to resend the request with "confirmAddExpense": true.',
      };
      logToolCall("add_expense", { category, amount }, refused);
      return JSON.stringify(refused);
    }
    const expense = addExpense(category, amount);
    const result = { added: true, expense, note: "Stored in memory only; it resets when the server restarts." };
    logToolCall("add_expense", { category, amount }, result);
    return JSON.stringify(result);
  },
  {
    name: "add_expense",
    description: "Record a new expense. Only use when the user explicitly asks to add or record an expense.",
    schema: z.object({
      category: z.string().min(1).describe("Expense category"),
      amount: z.number().positive().describe("Amount in INR, greater than zero"),
    }),
  },
);

export const expenseTools = [totalExpensesTool, categoryExpensesTool, expenseBreakdownTool, budgetStatusTool, addExpenseTool];
