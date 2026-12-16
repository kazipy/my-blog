import Link from "next/link";
import ContactForm from "./components/ContactForm";

export default function ContactPage() {
  return <main className="contact-page">
    <h1>Contact us</h1>
    <p>This version submits the form directly to a Next.js Server Action and validates the data on the server.</p>
    <ContactForm />
    <p><Link href="/contact/native">Open the native HTML form example</Link></p>
    <p><Link href="/contact/route-handler">Open the Route Handler version</Link></p>
  </main>;
}