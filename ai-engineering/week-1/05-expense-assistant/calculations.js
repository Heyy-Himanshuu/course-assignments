// Deterministic business logic. Every number the assistant reports is
// computed here in JavaScript, never by the language model.
import { expenses as defaultExpenses, monthlyBudget as defaultBudget } from "./expenseData.js";

export function getTotalExpenses(expenses = defaultExpenses) {
  return expenses.reduce((sum, expense) => sum + expense.amount, 0);
}

// Adds up amounts per category, e.g. { food: 2200, travel: 1800, ... }.
export function getExpenseBreakdown(expenses = defaultExpenses) {
  const breakdown = {};
  for (const expense of expenses) {
    breakdown[expense.category] = (breakdown[expense.category] ?? 0) + expense.amount;
  }
  return breakdown;
}

// Unknown categories return found:false rather than a misleading zero.
export function getCategoryExpenses(category, expenses = defaultExpenses) {
  const wanted = category.trim().toLowerCase();
  const matching = expenses.filter((expense) => expense.category === wanted);

  if (matching.length === 0) {
    return {
      found: false,
      category: wanted,
      message: "No expenses are recorded for this category.",
      recordedCategories: Object.keys(getExpenseBreakdown(expenses)),
    };
  }
  return { found: true, category: wanted, total: getTotalExpenses(matching), entries: matching.length };
}

// proposedAmount is optional: it answers "can I spend another X?" with
// exact arithmetic instead of leaving the subtraction to the model.
export function getBudgetStatus(proposedAmount, expenses = defaultExpenses, budget = defaultBudget) {
  const totalSpent = getTotalExpenses(expenses);
  const remaining = budget - totalSpent;
  const status = { currency: "INR", monthlyBudget: budget, totalSpent, remaining, overBudget: remaining < 0 };

  if (proposedAmount !== undefined) {
    const remainingAfter = remaining - proposedAmount;
    status.proposedAmount = proposedAmount;
    status.remainingAfterProposed = remainingAfter;
    status.affordable = remainingAfter >= 0;
    status.shortfall = remainingAfter < 0 ? -remainingAfter : 0;
  }
  return status;
}

// Bonus. Returns a new expense record after validating the input.
export function addExpense(category, amount, expenses = defaultExpenses) {
  const cleanCategory = category.trim().toLowerCase();
  if (!cleanCategory) throw new Error("category is required");
  if (!Number.isFinite(amount) || amount <= 0) throw new Error("amount must be a positive number");

  const nextId = expenses.reduce((max, expense) => Math.max(max, expense.id), 0) + 1;
  const expense = { id: nextId, category: cleanCategory, amount };
  expenses.push(expense);
  return expense;
}
