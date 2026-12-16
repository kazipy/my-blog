import { Suspense } from "react";
import Link from "next/link";

async function ThanksMessage({ searchParams }: { searchParams: Promise<{ name?: string }> }) {
  const params = await searchParams;
  return <><h1>Thank you{params.name ? `, ${params.name}` : ""}!</h1><p>Your form submission has been received.</p></>;
}

export default function ThanksPage({ searchParams }: { searchParams: Promise<{ name?: string }> }) {
  return <main className="contact-page">
    <Suspense fallback={<p>Loading confirmation…</p>}>
      <ThanksMessage searchParams={searchParams} />
    </Suspense>
    <Link href="/contact">Return to contact form</Link>
  </main>;
}