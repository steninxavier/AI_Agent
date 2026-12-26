import { tool } from "langchain";
import { findPolies } from "../rag/query.ts";
import * as z from "zod";

export const policyTool = tool(
  async ({ query }) => JSON.stringify(await findPolies(query)),
  {
    name: "policyTool",
    description:
      "to find waren kaufen rules for delivery charges and payment methods.",
    schema: z.object({
      query: z.string().describe("it is the policy question to search for"),
    }),
  },
);
