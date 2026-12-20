import OpenAI from "openai";
import dotenv from "dotenv";
import { productsListTool } from "./products-list-tool.ts";
import { toResponseInputItems } from "openai/lib/responses/ResponseInputItems";
import { productsStockTool } from "./products-stock-tool.ts";
dotenv.config();
// created a new OpenAI client with the API key from the environment variable
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
// configuration for the model and instructions for the assistant
const config = {
  model: "gpt-4.1-mini",
  instructions:
    "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.",
};
// query to ask the model, if no query is provided, use a default query
const query =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";
// a tool for the model to call the products_list function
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
// a tool for the model to the product_stock function
const stockTool: OpenAI.Responses.Tool = {
  type: "function",
  name: "product_stock",
  description: "Get current stock of the product.",
  parameters: {
    type: "object",
    properties: {
      productId: {
        type: "number",
        description: "The ID of the product to get the stock for.",
      },
    },
    required: ["productId"],
    additionalProperties: false,
  },
  strict: true,
};
const input: OpenAI.Responses.ResponseInput = [
  { role: "user", content: query },
];
async function runTool(call: OpenAI.Responses.ResponseFunctionToolCall) {
  if (call.name === "products_list") {
    const productsList = await productsListTool();
    return productsList;
  } else if (call.name === "product_stock") {
    const { productId } = JSON.parse(call.arguments);
    const stock = await productsStockTool(productId);
    return stock;
  } else {
    throw new Error(`Unknown tool: ${call.name}`);
  }
}
// run agent
async function runAgent() {
  // agent loop
  for (let count = 0; count <= 4; count++) {
    const response = await client.responses.create({
      ...config,
      input: input,
      tools: [productsTool, stockTool],
      tool_choice: count === 4 ? "none" : "auto",
      parallel_tool_calls: false,
    });
    // check if the model wants to call tools
    const call = response.output.find((item) => item.type === "function_call");
    console.log(call);
    if (!call) {
      // if the model does not want to call tools, return the output text
      return response.output_text;
    }
    const toolOutput = await runTool(call);
    input.push(...toResponseInputItems(response.output));
    input.push({
      type: "function_call_output",
      call_id: call.call_id,
      output: JSON.stringify(toolOutput),
    });
  }
}
const result = await runAgent();
console.log(result);
