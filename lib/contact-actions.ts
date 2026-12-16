"use server";

import { redirect } from "next/navigation";
import { contactSchema, type ContactFormState } from "./contact-schema";
import { insertContact } from "./contact-db";

export async function submitContact(_previousState: ContactFormState, formData: FormData): Promise<ContactFormState> {
  const parsed = contactSchema.safeParse(Object.fromEntries(formData));
  if (!parsed.success) {
    return {
      success: false,
      message: "Please correct the highlighted fields.",
      errors: parsed.error.flatten().fieldErrors,
    };
  }
  await insertContact(parsed.data);
  const name = encodeURIComponent(parsed.data.name);
  redirect(`/contact/thanks?name=${name}`);
}