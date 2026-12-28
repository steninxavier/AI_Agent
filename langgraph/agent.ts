import {
  END,
  MessagesValue,
  START,
  StateGraph,
  StateSchema,
} from "@langchain/langgraph";
import { productsListTool, productsStockTool } from "../langchain/tools.ts";
import { policyTool } from "../langchain/policy-tool.ts";
import { checkoutTool } from "./checkout-tool.ts";
import { llmModel } from "../langchain/model.ts";
import { ToolNode } from "@langchain/langgraph/prebuilt";
import { AIMessage, BaseMessage } from "@langchain/core/messages";

const state = new StateSchema({
  messages: MessagesValue,
});
const tools = [productsListTool, productsStockTool, policyTool, checkoutTool];
const modelWithTools = llmModel.bindTools(tools, {
  parallel_tool_calls: false,
});
const systemPrompt =
  "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.";
export async function callModelWithTools({
  messages,
}: {
  messages: BaseMessage[];
}) {
  const reply = await modelWithTools.invoke([
    {
      role: "system",
      content: systemPrompt,
    },
    ...messages,
  ]);
  return { messages: [reply] };
}
const toolNode = new ToolNode(tools);
export const agentGraph = new StateGraph(state)
  .addNode("llm", callModelWithTools)
  .addNode("tools", toolNode)
  .addEdge(START, "llm")
  .addConditionalEdges("llm", ({ messages }) => {
    const reply = messages.at(-1);
    if (AIMessage.isInstance(reply) && reply.tool_calls?.length) {
      return "tools";
    }
    return END;
  })
  .addEdge("tools", "llm")
  .compile();
