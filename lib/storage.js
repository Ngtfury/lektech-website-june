import fs from "node:fs/promises";
import path from "node:path";

/**
 * Tiny file-backed JSON store. Replace with a real DB (Postgres + Prisma,
 * MongoDB, Supabase) for production. Schema lives in prisma/schema.prisma.
 */
const DATA_DIR = process.env.VERCEL
  ? path.join(require('os').tmpdir(), ".data")
  : path.join(process.cwd(), ".data");

async function ensureDir() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
  } catch {}
}

async function readCollection(name) {
  await ensureDir();
  const file = path.join(DATA_DIR, `${name}.json`);
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeCollection(name, items) {
  const file = path.join(DATA_DIR, `${name}.json`);
  try {
    await ensureDir();
    await fs.writeFile(file, JSON.stringify(items, null, 2), "utf8");
  } catch (err) {
    console.warn(`[storage] Warning: could not write to ${file}. Data will not be persisted.`, err.message);
  }
}

export async function insert(collection, doc) {
  const items = await readCollection(collection);
  const record = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...doc,
  };
  items.unshift(record);
  await writeCollection(collection, items);
  return record;
}

export async function list(collection, limit = 50) {
  const items = await readCollection(collection);
  return items.slice(0, limit);
}

export async function update(collection, id, patch) {
  const items = await readCollection(collection);
  const idx = items.findIndex((i) => i.id === id);
  if (idx === -1) return null;
  items[idx] = { ...items[idx], ...patch, updatedAt: new Date().toISOString() };
  await writeCollection(collection, items);
  return items[idx];
}
