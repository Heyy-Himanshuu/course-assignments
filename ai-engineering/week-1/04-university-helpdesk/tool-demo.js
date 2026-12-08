// Step 4 of the guide: test the tool on its own, without any model.
// Run: npm run demo:04
import { universityInfoTool } from "./tools.js";

console.log("Known topic   ->", await universityInfoTool.invoke({ topic: "Library " }));
console.log("Unknown topic ->", await universityInfoTool.invoke({ topic: "hostel wifi" }));

try {
  await universityInfoTool.invoke({ topic: 42 });
} catch (error) {
  console.log("Wrong type    -> rejected by the Zod schema");
}
