import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact-schema";
import { insertContact } from "@/lib/contact-db";

export async function POST(request: Request) {
  const formData = await request.formData();
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid contact details", errors: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  await insertContact(parsed.data);
  const destination = new URL("/contact/thanks", request.url);
  destination.searchParams.set("name", parsed.data.name);
  return NextResponse.redirect(destination, 303);
}