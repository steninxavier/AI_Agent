import { llmModelWithTools } from "./model.ts";
import { runTool } from "./runTools.ts";
import type { ToolCall } from "@langchain/core/messages";
const query =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";
const message = [
  {
    role: "system",
    content:
      "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.",
  },
  {
    role: "user",
    content: query,
  },
];

const response = await llmModelWithTools.invoke(message);
const calls: ToolCall[] = response.tool_calls ?? [];

if (calls?.length === 0) {
  console.log("No tool calls made by the model.");
  console.log("Response:", response.content);
} else {
  console.log("Tool calls made by the model:", calls);
  const toolResult = await runTool(calls[0]!);
  console.log("Tool result:", toolResult);
  const finalResponse = await llmModelWithTools.invoke([
    ...message,
    response,
    toolResult,
  ]);
  console.log("Final response:", finalResponse.content);
}
