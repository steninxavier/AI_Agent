import axios from "axios";
import type { Product } from "./types/interfaces.ts";
export const productsStockTool = async (productId: number): Promise<number> => {
  const response = await axios.get<Product>(
    `https://fakestoreapi.com/products/${productId}`,
  );
  const stock = response.data.rating?.count;
  return stock;
};
