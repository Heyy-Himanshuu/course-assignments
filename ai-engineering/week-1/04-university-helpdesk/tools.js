import { tool } from "langchain";
import { z } from "zod";
import { logToolCall } from "../shared/agent.js";
import { getUniversityInformation } from "./lookup.js";
import { universityInformation } from "./universityData.js";

const topics = universityInformation.map((item) => item.topic).join(", ");

// tool(callback, config): the callback does the work on our server; the
// name, description and schema are what the model sees when choosing a tool.
export const universityInfoTool = tool(
  ({ topic }) => {
    const result = getUniversityInformation(topic);
    logToolCall("get_university_information", { topic }, result);
    return JSON.stringify(result);
  },
  {
    name: "get_university_information",
    description:
      "Look up the official university policy or schedule for one topic. " +
      "Call it once per topic. Returns found:false when nothing is recorded.",
    schema: z.object({
      topic: z.string().describe(`One topic keyword. Recorded topics: ${topics}`),
    }),
  },
);
