import { readFile } from "node:fs/promises";
import {
  collectionName,
  createEmbeddings,
  dimensions,
  distance,
  policies,
  qdrantClient,
} from "./shared.ts";
import type { Policies } from "./shared.ts";
import { randomUUID } from "node:crypto";

const { exists } = await qdrantClient.collectionExists(collectionName);

if (!exists) {
  await qdrantClient.createCollection(collectionName, {
    vectors: {
      size: dimensions,
      distance: distance,
    },
  });
}

function chunkDocument(text: string) {
  const data = text
    .trim()
    .split("\r\n\r\n")
    .map((chunk) => chunk.trim())
    .filter((chunk) => chunk.length > 0);
  return data;
}
async function storeEmbeddings(
  filePath: Policies,
  chunks: string[],
  vectors: number[][],
): Promise<void> {
  const points = chunks.map((chunk, i) => {
    const vector = vectors[i];
    if (vector === undefined) {
      throw new Error(`Missing embedding for chunk ${i}`);
    }
    return {
      id: randomUUID(),
      vector: vector,
      payload: {
        id: `${filePath.name}-${filePath.id}`,
        text: chunk,
      },
    };
  });
  await qdrantClient.upsert(collectionName, { points });
  console.log("points pushed");
}
for (const file of policies) {
  const content = await readFile(file.path, "utf-8");
  const chunks = chunkDocument(content);
  const vectors = await createEmbeddings(chunks);
  await storeEmbeddings(file, chunks, vectors);
}
