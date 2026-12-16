import Form from "next/form";
import Link from "next/link";

export default function NativeContactPage() {
  return <main className="contact-page">
    <h1>Native contact form</h1>
    <p>This basic example uses browser-native required and email input validation. The Next.js Form component navigates to the Thanks page with query parameters.</p>
    <Form action="/contact/thanks" className="contact-form">
      <label>Name<input name="name" required maxLength={50} /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Reason<select name="reason" required defaultValue=""><option value="" disabled>Select a reason</option><option>Question</option><option>Feedback</option><option>Support</option></select></label>
      <label>Notes<textarea name="notes" rows={4} /></label>
      <button type="submit">Continue</button>
    </Form>
    <p><Link href="/contact">Back to Server Action form</Link></p>
  </main>;
}