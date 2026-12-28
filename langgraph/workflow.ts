import { validate, lookUp, subTotal, delivery } from "./steps.ts";
import type { ProductDetails } from "./steps.ts";
export async function checkout({ itemId, quantity }: ProductDetails) {
  const check = validate({ itemId, quantity });
  if (check.reason) return check;

  const productInfo = await lookUp({ itemId, quantity });
  if (productInfo.reason) return productInfo;
  const { unitPrice } = productInfo;

  if (unitPrice) {
    const { subTotalAmount } = subTotal({ unitPrice, quantity });

    const finalAmount = delivery({ subTotalAmount });
    return { ...finalAmount, subTotalAmount, ...productInfo };
  }
}

const finalCheckout = await checkout({ itemId: 1, quantity: 1 });
console.log("final", finalCheckout);
