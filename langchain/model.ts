import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";
import { productsListTool, productsStockTool } from "./tools.ts";
dotenv.config();
export const llmModel = new ChatOpenAI({
  modelName: "gpt-4.1-mini",
});
export const llmModelWithTools = llmModel.bindTools([
  productsListTool,
  productsStockTool,
]);
