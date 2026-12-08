import { createApp } from "./app.js";
import { generateText } from "./geminiClient.js";

const PORT = process.env.PORT || 3001;
createApp(generateText).listen(PORT, () => {
  console.log(`01 Customer Support Assistant on http://localhost:${PORT}`);
});
