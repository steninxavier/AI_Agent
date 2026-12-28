import { AIMessage } from "@langchain/core/messages";
import { agentGraph } from "./agent.ts";

const query =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";
const response = await agentGraph.invoke(
  {
    messages: [{ role: "human", content: query }],
  },
  {
    recursionLimit: 20,
  },
);

for (const message of response.messages) {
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
