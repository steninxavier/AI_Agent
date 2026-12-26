import { collectionName, createEmbeddings, qdrantClient } from "./shared.ts";

export async function findPolies(query: string) {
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
