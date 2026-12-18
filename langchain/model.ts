import { ChatOpenAI } from "@langchain/openai";
import dotenv from "dotenv";
dotenv.config();
export const llmModel = new ChatOpenAI({
  modelName: "gpt-4.1-mini",
});
