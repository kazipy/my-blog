import Link from "next/link";

export default function RouteHandlerContactPage() {
  return <main className="contact-page">
    <h1>Contact us — Route Handler</h1>
    <p>This native HTML form sends a POST request to the app/api/contact Route Handler.</p>
    <form action="/api/contact" method="POST" className="contact-form">
      <label>Name<input name="name" required maxLength={50} /></label>
      <label>Email<input name="email" type="email" required /></label>
      <label>Reason<select name="reason" required defaultValue=""><option value="" disabled>Select a reason</option><option>Question</option><option>Feedback</option><option>Support</option></select></label>
      <label>Notes<textarea name="notes" rows={4} /></label>
      <button type="submit">Send with Route Handler</button>
    </form>
    <Link href="/contact">Compare with Server Action</Link>
  </main>;
}