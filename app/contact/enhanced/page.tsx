import Link from "next/link";
import ContactForm from "../components/ContactForm";

export default function EnhancedContactPage() {
  return <main className="contact-page">
    <h1>Enhanced form handling</h1>
    <p>The main Server Action form uses useActionState for validation feedback and useFormStatus for a pending indicator.</p>
    <ContactForm />
    <p><Link href="/contact">Back to contact form</Link></p>
  </main>;
}