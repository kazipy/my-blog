import { createClient } from "@libsql/client";

const url = process.env.DB_URL ?? "file:exercise-07/forms/data/forms.db";
import { mkdir } from "node:fs/promises";
import { dirname } from "node:path";
if (url.startsWith("file:")) await mkdir(dirname(url.slice(5)), { recursive: true });
const client = createClient({ url });
await client.execute(`
  CREATE TABLE IF NOT EXISTS contacts (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    reason TEXT NOT NULL,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);
console.log("Contact database and table are ready:", url);
await client.close();