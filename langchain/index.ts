import { llmModel } from "./model.ts";
const query =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";
const message = [
  {
    role: "system",
    content:
      "You are a helpful assistant that helps users with their questions and provides accurate information about Kaufen Waren.",
  },
  {
    role: "user",
    content: query,
  },
];

const response = await llmModel.invoke(message);
console.log("Response from the model:", response.content);
