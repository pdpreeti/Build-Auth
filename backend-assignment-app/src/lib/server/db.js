import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const DB_PATH = path.join(process.cwd(), "data", "db.json");

async function ensureDatabaseFile() {
  await mkdir(path.dirname(DB_PATH), { recursive: true });

  try {
    await readFile(DB_PATH, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") {
      throw error;
    }

    await writeFile(DB_PATH, JSON.stringify({ users: [], tasks: [] }, null, 2));
  }
}

export async function readDatabase() {
  await ensureDatabaseFile();
  const file = await readFile(DB_PATH, "utf8");
  return JSON.parse(file);
}

export async function writeDatabase(database) {
  await ensureDatabaseFile();
  await writeFile(DB_PATH, JSON.stringify(database, null, 2));
}

export function publicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
}
