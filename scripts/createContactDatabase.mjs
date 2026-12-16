import { createClient } from "@libsql/client";
import { mkdir, readFile } from "node:fs/promises";
import { dirname } from "node:path";

try {
  const localEnv = await readFile(".env.local", "utf8");
  const match = localEnv.match(/^\s*DB_URL\s*=\s*(.+)\s*$/m);
  if (!process.env.DB_URL && match) {
    process.env.DB_URL = match[1].replace(/^["']|["']$/g, "");
  }
} catch {
  // .env.local is optional; the default local database path is used.
}

const url = process.env.DB_URL ?? "file:exercise-07/forms/data/forms.db";
if (url.startsWith("file:")) {
  await mkdir(dirname(url.slice(5)), { recursive: true });
}
const client = createClient({ url });
await client.execute(\`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    reason TEXT NOT NULL,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
\`);
console.log("Contact database and table are ready:", url);
await client.close();
