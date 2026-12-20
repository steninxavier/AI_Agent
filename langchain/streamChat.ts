import { createAgent } from "langchain";
import { uuid7 } from "langsmith";
import dotenv from "dotenv";
import { productsListTool, productsStockTool } from "./tools.ts";
dotenv.config();

const agent = createAgent({
  model: "gpt-4.1-mini",
  tools: [productsListTool, productsStockTool],
});
const config = {
  configurable: {
    thread_id: uuid7(),
  },
};
const question =
  process.argv[2] ?? "how much does a T-Shirt cost at kaufen waren?";
const response = await agent.stream(
  { messages: [{ role: "user", content: question }] },
  { ...config, streamMode: "messages" },
);
for await (const chunk of response) {
  const entry = Object.entries(chunk)[0];
  if (!entry) continue;
  const [step, content] = entry;
  console.log(
    `step:${step}-content: ${"content" in content ? content.content : JSON.stringify(content)}`,
  );
}
