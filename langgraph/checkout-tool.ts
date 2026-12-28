import { tool } from "langchain";
import { checkoutGraph } from "./checkout-graph.ts";
import z from "zod";

export const checkoutTool = tool(
  async ({ itemId, quantity }) =>
    await checkoutGraph.invoke({ itemId, quantity }),
  {
    name: "checkout-tool",
    description:
      "This is a tool to find checkout details and the amount needs to be paid.",
    schema: z.object({
      itemId: z.number().int().positive(),
      quantity: z.number().int().positive(),
    }),
  },
);
