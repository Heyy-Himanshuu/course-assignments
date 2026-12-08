import { createApp } from "./app.js";
import { llm } from "../shared/llm.js";

const PORT = process.env.PORT || 3002;
createApp(llm).listen(PORT, () => {
  console.log(`02 Interview Feedback System on http://localhost:${PORT}`);
});
