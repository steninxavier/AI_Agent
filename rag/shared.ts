import { QdrantClient } from "@qdrant/js-client-rest";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();
export const dimensions = 1536;
export const collectionName = "Kaufen-waren";
export const distance = "Cosine";

export interface Policies {
  id: string;
  path: string;
  name: string;
}
export const policies = [
  {
    id: "646592dd-cbb9-45ea-97d9-1dea1f1fd426",
    path: "./knowledge=base/payment-policies.md",
    name: "Payment Policies",
  },
  {
    id: "7838aaa9-9072-4a4c-a554-eb780e7bbc5a",
    path: "./knowledge=base/delivery-policies.md",
    name: "Delivery Policies",
  },
];
const qdrantUrl = process.env.QDRANT_HOST;
const qdrantApiKey = process.env.QDRANT_API_KEY;

if (!qdrantUrl || !qdrantApiKey) {
  throw new Error("QDRANT_HOST and QDRANT_API_KEY are required.");
}

export const qdrantClient = new QdrantClient({
  url: qdrantUrl,
  apiKey: qdrantApiKey,
});
const openAIClient = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
export async function createEmbeddings(chunks: string[]) {
  const response = await openAIClient.embeddings.create({
    model: "text-embedding-3-small",
    input: chunks,
    dimensions,
    encoding_format: "float",
  });
  return response.data.map((item) => item.embedding);
}
