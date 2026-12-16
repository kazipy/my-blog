"use client";

import { useActionState } from "react";
import { submitContact } from "@/lib/contact-actions";
import type { ContactFormState } from "@/lib/contact-schema";
import SubmitButton from "./SubmitButton";

const initialState: ContactFormState = { success: false, message: "" };

export default function ContactForm() {
  const [state, formAction] = useActionState(submitContact, initialState);
  return (
    <form action={formAction} className="contact-form">
      <label>Name<input name="name" required maxLength={50} /></label>
      {state.errors?.name && <p className="field-error">{state.errors.name[0]}</p>}
      <label>Email<input name="email" type="email" required /></label>
      {state.errors?.email && <p className="field-error">{state.errors.email[0]}</p>}
      <label>Reason<select name="reason" required defaultValue=""><option value="" disabled>Select a reason</option><option value="Question">Question</option><option value="Feedback">Feedback</option><option value="Support">Support</option></select></label>
      {state.errors?.reason && <p className="field-error">{state.errors.reason[0]}</p>}
      <label>Notes<textarea name="notes" rows={4} /></label>
      {state.message && <p role="alert">{state.message}</p>}
      <SubmitButton />
    </form>
  );
}