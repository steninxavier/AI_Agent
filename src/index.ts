import OpenAI from "openai";
import dotenv from "dotenv";
import { productsListTool } from "./products-list-tool.ts";
dotenv.config();
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const config = {
  model: "gpt-6-luna",
  instructions:
    "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.",
};
const query =
  process.argv[2] ?? "how much does a T-Shirts cost at kaufen waren?";
const productsList = await productsListTool();
const input = query + "\n\n" + JSON.stringify(productsList);
const response = await client.responses.create({
  ...config,
  input,
});

console.log(response.output_text);
