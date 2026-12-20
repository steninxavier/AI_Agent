import { tool } from "langchain";
import { productsListTool as productsListToolFn } from "../src/products-list-tool.ts";
import { productsStockTool as productsStockToolFn } from "../src/products-stock-tool.ts";
import * as z from "zod";
export const productsListTool = tool(() => productsListToolFn(), {
  name: "products-list-tool",
  description:
    "Use this tool to get a list of products available at Kaufen Waren.",
  schema: z.object({}),
});

export const productsStockTool = tool(
  ({ productId }) => productsStockToolFn(productId),
  {
    name: "products-stock-tool",
    description:
      " Use this tool to get the stock information of a specific product at Kaufen Waren.",
    schema: z.object({
      productId: z.number(),
    }),
  },
);
