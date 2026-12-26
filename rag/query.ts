import { collectionName, createEmbeddings, qdrantClient } from "./shared.ts";

async function findResults(query: string) {
  const [vector] = await createEmbeddings([query]);
  if (!vector) {
    throw new Error("Failed to create a query embedding.");
  }
  const response = await qdrantClient.query(collectionName, {
    query: vector,
    limit: 3,
    with_payload: true,
  });
  return response.points.map((item) => item.payload);
}
console.log(
  await findResults("how much money should i spend to get a product at home?"),
);
