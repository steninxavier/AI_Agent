import { createAgent } from "langchain";
import { AIMessage } from "@langchain/core/messages";
import { productsListTool, productsStockTool } from "./tools.ts";
import dotenv from "dotenv";
import { policyTool } from "./policy-tool.ts";
dotenv.config();
const agent = createAgent({
  model: "gpt-4.1-mini",
  tools: [productsListTool, productsStockTool, policyTool],
  systemPrompt:
    "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.",
});
const question =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";

const result = await agent.invoke(
  {
    messages: [{ role: "user", content: question }],
  },
  {
    recursionLimit: 10,
  },
);
for (const message of result.messages) {
  const type = message.type;
  console.log("\n");
  if (AIMessage.isInstance(message) && message.tool_calls?.length) {
    for (const toolCall of message.tool_calls) {
      console.log("Tool call made by the model:", toolCall);
    }
  } else if (type === "tool") {
    console.log(type, message.name, message.content);
  } else {
    console.log(type, message.content);
  }
}
