import "server-only";
import { createClient } from "@libsql/client";
import type { Contact } from "./contact-schema";

const url = process.env.DB_URL ?? "file:exercise-07/forms/data/forms.db";
const client = createClient({ url });

export async function insertContact(contact: Contact) {
  await client.execute({
    sql: "INSERT INTO contacts (name, email, reason, notes) VALUES (?, ?, ?, ?)",
    args: [contact.name, contact.email, contact.reason, contact.notes ?? null],
  });
}

export async function getContacts() {
  const result = await client.execute("SELECT id, name, email, reason, notes, created_at FROM contacts ORDER BY id DESC");
  return result.rows;
}