import { productsListTool, productsStockTool } from "./tools.ts";
import type { ToolCall } from "@langchain/core/messages";
export async function runTool(call: ToolCall) {
  if (call.name === "products-list-tool") {
    return productsListTool.invoke(call);
  } else if (call.name === "products-stock-tool") {
    return productsStockTool.invoke(call);
  } else {
    throw new Error(`Unknown tool: ${call.name}`);
  }
}
