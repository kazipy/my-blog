import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>404 - Page Not Found</h1>

      <p>
        Sorry, the page you are looking for does not exist or may have been
        moved.
      </p>

      <Link href="/">Return to Homepage</Link>
    </main>
  );
}
