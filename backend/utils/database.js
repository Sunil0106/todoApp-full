import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dbPath = path.join(__dirname, "../data/db.json");

let writeQueue = Promise.resolve();

// READ DATABASE
export const readDB = async () => {
  try {
    const content = await fs.readFile(dbPath, "utf-8");

    return JSON.parse(content);
  } catch (error) {
    console.error("Database read error:", error);
    throw error;
  }
};

// WRITE DATABASE
export const writeDB = async (data) => {
  const writeOperation = writeQueue.then(async () => {
    const content = JSON.stringify(data, null, 2);

    await fs.writeFile(dbPath, content, "utf-8");
  });

  // Keep the queue usable if one write fails.
  writeQueue = writeOperation.catch(() => {});

  return writeOperation;
};
