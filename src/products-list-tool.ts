import axios from "axios";

export const productsListTool = async () => {
  console.log("Products List Tool is running...");
  const response = await axios.get("https://fakestoreapi.com/products");
  return response.data;
};
