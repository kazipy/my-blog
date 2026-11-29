import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="container">
      <h1>404 - Page Not Found</h1>

      <p>
        Sorry, the page you are looking for does not exist or may have been
        moved.
      </p>

      <Link to="/">Return to Homepage</Link>
    </main>
  );
}
