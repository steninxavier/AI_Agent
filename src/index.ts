import OpenAI from "openai";
import dotenv from "dotenv";
import { productsListTool } from "./products-list-tool.ts";
import { toResponseInputItems } from "openai/lib/responses/ResponseInputItems";
dotenv.config();
// create a new OpenAI client with the API key from the environment variable
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
// configuration for the model and instructions for the assistant
const config = {
  model: "gpt-6-luna",
  instructions:
    "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.",
};
// query to ask the model, if no query is provided, use a default query
const query =
  process.argv[2] ?? "how much does a T-Shirts cost at kaufen waren?";
// create a tool for the model to call the products_list function
const productsTool: OpenAI.Responses.Tool = {
  type: "function",
  name: "products_list",
  description: "Get current products for kaufen waren.",
  parameters: {
    type: "object",
    properties: {},
    required: [],
    additionalProperties: false,
  },
  strict: true,
};
const input: OpenAI.Responses.ResponseInput = [
  { role: "user", content: query },
];
// first call to the model to get the response and check if it wants to call the products_list tool
const response = await client.responses.create({
  ...config,
  input: input,
  tools: [productsTool],
  parallel_tool_calls: false,
});
// check if the model wants to call the products_list tool
const call = response.output.find((item) => item.type === "function_call");
if (!call) {
  // if the model does not want to call the products_list tool, just print the response
  console.log(response.output_text);
} else {
  // if the model wants to call the products_list tool, call it and pass the output back to the model
  const productsList = await productsListTool();
  input.push(...toResponseInputItems(response.output));
  input.push({
    type: "function_call_output",
    call_id: call.call_id,
    output: JSON.stringify(productsList),
  });
  const finalResponse = await client.responses.create({
    ...config,
    input: input,
  });
  console.log(finalResponse.output_text);
}
