import { AIMessage, BaseMessage } from "@langchain/core/messages";
import { agentGraph } from "./agent.ts";

const query =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";
const updates = await agentGraph.stream(
  {
    messages: [{ role: "human", content: query }],
  },
  {
    streamMode: "updates",
    recursionLimit: 20,
  },
);
for await (const update of updates) {
  for (const nodeUpdate of Object.values(update)) {
    const candidateMessages =
      nodeUpdate && typeof nodeUpdate === "object" && "messages" in nodeUpdate
        ? nodeUpdate.messages
        : Array.isArray(nodeUpdate)
          ? nodeUpdate
          : [];

    if (!Array.isArray(candidateMessages)) {
      continue;
    }

    for (const candidate of candidateMessages) {
      if (!BaseMessage.isInstance(candidate)) {
        continue;
      }
      const message = candidate;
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
  }
}
