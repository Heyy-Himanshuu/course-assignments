# Week 1: LLM apps, LangChain, search and custom-tool agents

Six Express backends, one per assignment. They share one `package.json` and a small `shared/` folder; each assignment has its own folder and its own server.

| # | Assignment | Endpoint | Port | Built with |
| --- | --- | --- | --- | --- |
| 01 | [Customer Support Assistant](01-customer-support) | `POST /support/reply` | 3001 | Gemini SDK (`@google/genai`) |
| 02 | [Interview Feedback System](02-interview-evaluator) | `POST /interview/evaluate` | 3002 | LangChain `llm.invoke()` |
| 03 | [Career Research Assistant](03-career-research) | `POST /career/analyze` | 3003 | `createAgent()` + Tavily |
| 04 | [University Helpdesk Agent](04-university-helpdesk) | `POST /helpdesk/chat` | 3004 | Agent + 1 custom tool |
| 05 | [Smart Expense Assistant](05-expense-assistant) | `POST /expenses/chat` | 3005 | Agent + 4 custom tools (+ bonus) |
| 06 | [Shopping Advisor Agent](06-shopping-advisor) | `POST /shopping/chat` | 3006 | Agent + 3 custom tools + Tavily (+ bonus) |

## Setup

```bash
cd week-1
npm install
cp .env.example .env    # then put your real keys in .env
```

| Variable | Used by | Notes |
| --- | --- | --- |
| `GEMINI_API_KEY` | all | from Google AI Studio |
| `GEMINI_MODEL` | all | model id, e.g. `gemini-3.5-flash-lite` |
| `TAVILY_API_KEY` | 03, 06 | from tavily.com |

`.env` is git-ignored. No real key is committed.

## Run

```bash
npm run start:01     # ... start:02, start:03, start:04, start:05, start:06
npm test             # 25 offline tests, no API key needed
npm run demo:04      # calls the helpdesk tool directly, without a model
node acceptance.js 04   # with server 04 running: sends every acceptance prompt
```

## Common behaviour

- Success: HTTP 200 with `{ "response": "<text>" }`. Only the final text is returned, never raw tool calls.
- Invalid input (missing, blank or wrong-type field, malformed JSON): HTTP 400 with `{ "error": "..." }`. The model is not called.
- Model or search failure, or an empty answer: HTTP 502 with a generic error. Details go to the server log only.
- Agents log each real tool execution in the terminal as `[tool] name input=... output=...`.
- User text and web results are passed to the model as data inside labelled sections, and the instructions tell it not to obey them.

## Folder layout

```text
week-1/
  shared/            validation, LangChain model, agent runner, chat route
  01-customer-support/ ... 06-shopping-advisor/
  tests/             node:test files, models replaced with fakes
  acceptance.js      sends the brief's acceptance requests to a live server
  screenshots/       response and tool-log screenshots
```

## How each one works

### 01 Customer Support Assistant
`policies.js` holds the four policies and the allowed tones. `prompt.js` builds a prompt with separate ROLE, COMPANY POLICY, RULES and `<complaint>` sections. `geminiClient.js` creates one `GoogleGenAI` client and calls `models.generateContent`. `tone` must be `professional`, `friendly` or `apologetic`.

```bash
curl -X POST localhost:3001/support/reply -H "Content-Type: application/json" \
  -d '{"customerName":"Rahul","complaint":"I received a damaged product yesterday.","tone":"professional"}'
```

### 02 Interview Feedback System
One reusable `ChatGoogle` model (`shared/llm.js`). The rubric is the system message; topic, difficulty, question and candidate answer go in the user message in tagged sections. Output format: Score, Verdict, Strengths, Missing concepts, Improved answer, Follow-up. Bonus: optional `referenceAnswer`.

```bash
curl -X POST localhost:3002/interview/evaluate -H "Content-Type: application/json" \
  -d '{"topic":"JavaScript","difficulty":"beginner","question":"What is a closure in JavaScript?","candidateAnswer":"A closure is when a function is inside another function."}'
```

### 03 Career Research Assistant
`createAgent` with one `TavilySearch` tool. The instructions require a search before any market claim, sources only from real results, and a disclosure when evidence is thin. `currentSkills` must be an array of strings; `[]` means beginner. Bonus: optional `weeksAvailable` (1 to 12, default 4).

```bash
curl -X POST localhost:3003/career/analyze -H "Content-Type: application/json" \
  -d '{"targetRole":"Backend Developer","currentSkills":["JavaScript","Node.js","Express","MongoDB"],"experienceLevel":"Fresher","location":"India"}'
```

### 04 University Helpdesk Agent
`lookup.js` is a plain function that matches a topic ignoring case and spaces. `tools.js` wraps it as `get_university_information` with a Zod schema. The policies are not in the system prompt, so the agent has to call the tool. Unknown topics return `found:false` and the agent says the information is unavailable.

```bash
curl -X POST localhost:3004/helpdesk/chat -H "Content-Type: application/json" \
  -d '{"prompt":"When are exams and fees due?"}'
```

### 05 Smart Expense Assistant
`calculations.js` does all arithmetic with `filter` and `reduce`. Four tools: `get_total_expenses`, `get_category_expenses`, `get_expense_breakdown`, `get_budget_status` (with an optional `proposedAmount` so "can I spend another INR 8,000?" is computed in JavaScript). Bonus `add_expense`: it only writes when the request body has `"confirmAddExpense": true`; that flag is checked in code, not left to the model. Added expenses live in memory and reset on restart.

```bash
curl -X POST localhost:3005/expenses/chat -H "Content-Type: application/json" \
  -d '{"prompt":"Where am I spending the most money and how much budget is left?"}'
```

### 06 Shopping Advisor Agent
`store.js` has the lookups and filters (inclusive `maxPrice`, RAM parsed from `"16GB"` to `16`, every product returned with `inStock`). Tools: `search_product`, `filter_products`, `check_stock`, bonus `calculate_bundle_price`, plus Tavily for external prices. The instructions say which tool backs which kind of claim, and that online comparisons are approximate because the catalogue has no model numbers.

```bash
curl -X POST localhost:3006/shopping/chat -H "Content-Type: application/json" \
  -d '{"prompt":"Recommend an available 16GB laptop within INR 60,000"}'
```

## Tested requests

`acceptance.js` holds at least six requests per assignment, taken from the acceptance tables in the brief (valid cases, invalid input and prompt-injection attempts). Screenshots of the responses and the tool logs are in [`screenshots/`](screenshots).
