import { checkoutGraph } from "./checkout-graph.ts";

const response = await checkoutGraph.invoke({ itemId: 3, quantity: 505 });
console.log(response);
