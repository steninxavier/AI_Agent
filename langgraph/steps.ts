import { productsListTool } from "../src/products-list-tool.ts";
import { productsStockTool } from "../src/products-stock-tool.ts";
import { randomUUID } from "node:crypto";
export interface ProductDetails {
  itemId: number;
  quantity: number;
}
// Validate input data
export function validate({ itemId, quantity }: ProductDetails) {
  if (!itemId) return { reason: "choose an item" };

  if (!Number.isInteger(quantity) || quantity < 1)
    return { reason: "Quantity should be a postive whole number" };

  return {};
}
//  lookup products list and stock for availability
export async function lookUp({ itemId, quantity }: ProductDetails) {
  const productList = await productsListTool();
  const product = productList.find((prod) => prod.id === itemId);
  if (!product) return { reason: "product is not found" };
  const unitPrice: number | undefined = product?.price;
  if (unitPrice && unitPrice < 1) return { reason: "price is not available" };

  const available = await productsStockTool(itemId);
  if (available < 1) return { reason: "stock is empty" };

  if (available < quantity)
    return { reason: `only ${available} left in stock` };

  return { unitPrice, available };
}
// calculate subtotal
export function subTotal({
  unitPrice,
  quantity,
}: {
  unitPrice: number;
  quantity: number;
}) {
  return { subTotalAmount: unitPrice * quantity };
}
// calculate delivery fee and return all values
export function delivery({ subTotalAmount }: { subTotalAmount: number }) {
  let deliveryCharges = 0;
  if (subTotalAmount < 80) {
    deliveryCharges = 4.9;
  }
  return {
    deliveryCharges,
    totalAmount: subTotalAmount + deliveryCharges,
    orderId: randomUUID(),
  };
}
