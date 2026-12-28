import { END, START, StateGraph, StateSchema } from "@langchain/langgraph";
import z from "zod";
import { delivery, lookUp, subTotal, validate } from "./steps.ts";

const cartState = new StateSchema({
  itemId: z.number(),
  quantity: z.number(),
  deliveryCharges: z.number().optional(),
  totalAmount: z.number().optional(),
  orderId: z.string().optional(),
  subTotalAmount: z.number().optional(),
  unitPrice: z.number().optional(),
  available: z.number().optional(),
  reason: z.string().optional(),
});

export const checkoutGraph = new StateGraph(cartState)
  .addNode("validate", validate)
  .addNode("lookup", lookUp)
  .addNode("subtotal", subTotal)
  .addNode("delivery", delivery)
  .addEdge(START, "validate")
  .addConditionalEdges("validate", (state) => (state.reason ? END : "lookup"))
  .addConditionalEdges("lookup", (state) => (state.reason ? END : "subtotal"))
  .addEdge("subtotal", "delivery")
  .addEdge("delivery", END)
  .compile();
